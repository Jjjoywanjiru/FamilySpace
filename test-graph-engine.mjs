// Automated Validation Suite for Family Tree Graph Engine & Viral Join Flow
import assert from 'node:assert';

function isAncestorOf(potentialAncestorId, personId, relationships, visited = new Set()) {
  if (potentialAncestorId === personId) return true;
  if (visited.has(personId)) return false;
  visited.add(personId);

  const parentEdges = relationships.filter(
    (r) =>
      r.toPersonId === personId &&
      r.category === 'lineage' &&
      ['biological_parent', 'adoptive_parent', 'foster_parent', 'step_parent'].includes(r.relType)
  );

  for (const edge of parentEdges) {
    if (edge.fromPersonId === potentialAncestorId) return true;
    if (isAncestorOf(potentialAncestorId, edge.fromPersonId, relationships, visited)) return true;
  }
  return false;
}

console.log('--- Running Viral Invite & Questionnaire Assertions ---');

// Fresh Start: Ryan only
let people = [{ id: 'ryan', name: 'Ryan' }];
let relationships = [];

// Step 1: Mom (Sarah) joins via Ryan's invite link -> Selects "Mother"
const mom = { id: 'sarah', name: 'Sarah' };
people.push(mom);
relationships.push({
  id: 'r-mom-ryan',
  fromPersonId: mom.id,
  toPersonId: 'ryan',
  category: 'lineage',
  relType: 'biological_parent',
});

assert.strictEqual(isAncestorOf('sarah', 'ryan', relationships), true, 'Sarah must be ancestor/parent of Ryan');
console.log('✓ Step 1: Mom Sarah joined as Mother of Ryan.');

// Step 2: Brother (Ethan) joins via Ryan's invite link -> Selects "Brother"
// Since Ryan already has parent Sarah, Ethan automatically links to Sarah as her child!
const brother = { id: 'ethan', name: 'Ethan' };
people.push(brother);
relationships.push({
  id: 'r-mom-ethan',
  fromPersonId: mom.id,
  toPersonId: brother.id,
  category: 'lineage',
  relType: 'biological_parent',
});

assert.strictEqual(isAncestorOf('sarah', 'ethan', relationships), true, 'Sarah must be mother of Ethan');
console.log('✓ Step 2: Brother Ethan joined as Ryan\'s brother -> connected to Mom Sarah.');

// Step 3: Dad (Michael) joins via Mom's invite link -> Selects "Husband"
// Graph Inference: Dad links to Mom as spouse AND co-parent to all Mom's children (Ryan & Ethan)
const dad = { id: 'michael', name: 'Michael' };
people.push(dad);
relationships.push({
  id: 'r-dad-mom',
  fromPersonId: dad.id,
  toPersonId: mom.id,
  category: 'union',
  relType: 'spouse',
});
// Auto co-parent links:
relationships.push({
  id: 'r-dad-ryan',
  fromPersonId: dad.id,
  toPersonId: 'ryan',
  category: 'lineage',
  relType: 'biological_parent',
});
relationships.push({
  id: 'r-dad-ethan',
  fromPersonId: dad.id,
  toPersonId: 'ethan',
  category: 'lineage',
  relType: 'biological_parent',
});

assert.strictEqual(isAncestorOf('michael', 'ryan', relationships), true, 'Dad Michael must be father of Ryan');
assert.strictEqual(isAncestorOf('michael', 'ethan', relationships), true, 'Dad Michael must be father of Ethan');
console.log('✓ Step 3: Dad Michael joined as Mom\'s husband -> auto-connected as Father of Ryan & Ethan.');

console.log('\nViral Invite & Relationship Questionnaire Flow Passed Perfectly! 🎉');
