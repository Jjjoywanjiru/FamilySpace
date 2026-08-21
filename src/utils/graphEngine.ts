import type { Person, Relationship, RelationshipType } from '../types';

// ============================================================================
// Graph Cycle Detection & Integrity
// ============================================================================

/**
 * Checks if candidateAncestorId is already an ancestor of candidateDescendantId.
 * Used before adding a lineage edge (Parent -> Child) to guarantee DAG integrity.
 */
export function isAncestorOf(
  potentialAncestorId: string,
  personId: string,
  relationships: Relationship[],
  visited = new Set<string>()
): boolean {
  if (potentialAncestorId === personId) return true;
  if (visited.has(personId)) return false;
  visited.add(personId);

  // Find all parents of personId (lineage edges where toPersonId === personId)
  const parentEdges = relationships.filter(
    (r) =>
      r.toPersonId === personId &&
      r.category === 'lineage' &&
      ['biological_parent', 'adoptive_parent', 'foster_parent', 'step_parent', 'legal_guardian'].includes(r.relType)
  );

  for (const edge of parentEdges) {
    if (edge.fromPersonId === potentialAncestorId) {
      return true;
    }
    if (isAncestorOf(potentialAncestorId, edge.fromPersonId, relationships, visited)) {
      return true;
    }
  }

  return false;
}

/**
 * Validates whether adding a parent->child relationship is allowed.
 * Returns { valid: true } or { valid: false, error: string }
 */
export function validateNewRelationship(
  fromPersonId: string,
  toPersonId: string,
  relType: RelationshipType,
  relationships: Relationship[]
): { valid: boolean; error?: string } {
  if (fromPersonId === toPersonId) {
    return { valid: false, error: 'A person cannot have a relationship with themselves.' };
  }

  // If adding a parent->child lineage edge
  if (['biological_parent', 'adoptive_parent', 'foster_parent', 'step_parent', 'legal_guardian'].includes(relType)) {
    // Check if the prospective child is already an ancestor of the prospective parent
    if (isAncestorOf(toPersonId, fromPersonId, relationships)) {
      return {
        valid: false,
        error: 'Cyclic lineage detected: The selected child is already an ancestor of this person.',
      };
    }
  }

  // Check for exact duplicate edge
  const existingEdge = relationships.find(
    (r) => r.fromPersonId === fromPersonId && r.toPersonId === toPersonId && r.relType === relType
  );
  if (existingEdge) {
    return { valid: false, error: 'This relationship already exists in the family tree.' };
  }

  return { valid: true };
}

// ============================================================================
// Graph Traversal Queries
// ============================================================================

export function getParents(personId: string, relationships: Relationship[]): string[] {
  return relationships
    .filter((r) => r.toPersonId === personId && r.category === 'lineage')
    .map((r) => r.fromPersonId);
}

export function getChildren(personId: string, relationships: Relationship[]): string[] {
  return relationships
    .filter((r) => r.fromPersonId === personId && r.category === 'lineage')
    .map((r) => r.toPersonId);
}

export function getSpouses(personId: string, relationships: Relationship[]): string[] {
  const spouses: string[] = [];
  relationships
    .filter((r) => r.category === 'union' && ['spouse', 'partner', 'ex_spouse'].includes(r.relType))
    .forEach((r) => {
      if (r.fromPersonId === personId) spouses.push(r.toPersonId);
      else if (r.toPersonId === personId) spouses.push(r.fromPersonId);
    });
  return Array.from(new Set(spouses));
}

export function getSiblings(personId: string, relationships: Relationship[]): string[] {
  const parentIds = getParents(personId, relationships);
  if (parentIds.length === 0) return [];

  const siblings = new Set<string>();
  relationships
    .filter(
      (r) =>
        r.category === 'lineage' &&
        parentIds.includes(r.fromPersonId) &&
        r.toPersonId !== personId
    )
    .forEach((r) => siblings.add(r.toPersonId));

  return Array.from(siblings);
}

export function getAncestors(personId: string, relationships: Relationship[], maxDepth = 10): string[] {
  const ancestors = new Set<string>();
  const queue: { id: string; depth: number }[] = [{ id: personId, depth: 0 }];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current.depth >= maxDepth) continue;

    const parents = getParents(current.id, relationships);
    for (const parentId of parents) {
      if (!ancestors.has(parentId)) {
        ancestors.add(parentId);
        queue.push({ id: parentId, depth: current.depth + 1 });
      }
    }
  }

  return Array.from(ancestors);
}

export function getDescendants(personId: string, relationships: Relationship[], maxDepth = 10): string[] {
  const descendants = new Set<string>();
  const queue: { id: string; depth: number }[] = [{ id: personId, depth: 0 }];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current.depth >= maxDepth) continue;

    const children = getChildren(current.id, relationships);
    for (const childId of children) {
      if (!descendants.has(childId)) {
        descendants.add(childId);
        queue.push({ id: childId, depth: current.depth + 1 });
      }
    }
  }

  return Array.from(descendants);
}

// ============================================================================
// Relative Relationship Label Calculation
// ============================================================================

export function getRelativeDescription(
  targetPerson: Person,
  mePersonId: string | undefined,
  relationships: Relationship[],
  allPeople: Person[]
): string {
  if (!mePersonId || targetPerson.id === mePersonId) {
    return 'You';
  }

  const myParents = getParents(mePersonId, relationships);
  const myChildren = getChildren(mePersonId, relationships);
  const mySpouses = getSpouses(mePersonId, relationships);
  const mySiblings = getSiblings(mePersonId, relationships);

  if (mySpouses.includes(targetPerson.id)) return targetPerson.gender === 'female' ? 'Wife' : 'Husband';
  if (myChildren.includes(targetPerson.id)) return targetPerson.gender === 'female' ? 'Daughter' : 'Son';
  if (myParents.includes(targetPerson.id)) return targetPerson.gender === 'female' ? 'Mother' : 'Father';
  if (mySiblings.includes(targetPerson.id)) return targetPerson.gender === 'female' ? 'Sister' : 'Brother';

  // Grandparents
  for (const parentId of myParents) {
    const grandParents = getParents(parentId, relationships);
    if (grandParents.includes(targetPerson.id)) {
      return targetPerson.gender === 'female' ? 'Grandmother' : 'Grandfather';
    }
    // Aunts / Uncles
    const auntsUncles = getSiblings(parentId, relationships);
    if (auntsUncles.includes(targetPerson.id)) {
      return targetPerson.gender === 'female' ? 'Aunt' : 'Uncle';
    }
    // Cousins (Children of aunts/uncles)
    for (const auId of auntsUncles) {
      const cousins = getChildren(auId, relationships);
      if (cousins.includes(targetPerson.id)) {
        return 'Cousin';
      }
    }
  }

  // Fallback to generation-based description or generic
  if (targetPerson.generation === 1) return 'Ancestor';
  return targetPerson.gender === 'female' ? 'Relative' : 'Relative';
}

// ============================================================================
// Dynamic Layout Coordinates Engine
// ============================================================================

export interface NodePosition {
  x: number;
  y: number;
}

export interface TreeLayout {
  positions: Record<string, NodePosition>;
  width: number;
  height: number;
  generationY: Record<number, number>;
}

/**
 * Calculates adaptive positions for all nodes in the tree arranged by generation.
 */
export function calculateTreeLayout(
  people: Person[],
  relationships: Relationship[],
  canvasWidth = 420
): TreeLayout {
  const positions: Record<string, NodePosition> = {};
  const genMap: Record<number, Person[]> = {};

  people.forEach((p) => {
    const gen = p.generation || 2;
    if (!genMap[gen]) genMap[gen] = [];
    genMap[gen].push(p);
  });

  const generations = Object.keys(genMap)
    .map(Number)
    .sort((a, b) => a - b);

  const generationY: Record<number, number> = {};
  const startY = 75;
  const genHeight = 155;

  generations.forEach((gen, idx) => {
    generationY[gen] = startY + idx * genHeight;
    const members = genMap[gen];
    const count = members.length;
    const spacing = Math.max(105, (canvasWidth - 60) / (count + 1));
    const totalWidth = count * spacing;
    const startX = Math.max(65, (canvasWidth - totalWidth) / 2 + spacing / 2);

    members.forEach((m, mIdx) => {
      positions[m.id] = {
        x: Math.round(startX + mIdx * spacing),
        y: generationY[gen],
      };
    });
  });

  const maxHeight = startY + (generations.length || 1) * genHeight + 60;
  const calculatedWidth = Math.max(
    canvasWidth,
    ...generations.map((g) => (genMap[g]?.length || 0) * 115 + 80)
  );

  return {
    positions,
    width: calculatedWidth,
    height: maxHeight,
    generationY,
  };
}
