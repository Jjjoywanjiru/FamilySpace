import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  Person,
  Relationship,
  PersonNote,
  Memory,
  VoiceNote,
  PhotoAlbum,
  FamilyEvent,
  NotificationItem,
  FamilySpace,
  UserPersona,
  RelationshipType,
  RelationshipCategory,
  VisibilityScope,
  NoteType,
  GenderType,
  LivingStatus,
} from '../types';
import { validateNewRelationship, getChildren } from '../utils/graphEngine';

// ============================================================================
// Fresh Starter Seed (Ryan as sole founder)
// ============================================================================

export const RYAN_FRESH_PERSON: Person = {
  id: 'person-ryan',
  familySpaceId: 'space-ryan',
  claimedByUserId: 'user-ryan',
  firstName: 'Ryan',
  lastName: 'Walker',
  preferredName: 'Ryan',
  gender: 'male',
  birthYear: '1998',
  birthDate: 'October 14',
  birthPlace: 'Seattle, WA',
  livingStatus: 'living',
  bio: 'Starting our family tree from scratch! Building our shared legacy one connection at a time.',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&auto=format',
  color: '#FFF0EB',
  ringColor: '#FF7B54',
  badges: [],
  generation: 2, // Center generation
};

export const RYAN_FRESH_USER: UserPersona = {
  id: 'user-ryan',
  email: 'ryan@familytree.app',
  fullName: 'Ryan Walker',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&auto=format',
  role: 'owner',
  claimedPersonId: 'person-ryan',
};

export const RYAN_FRESH_SPACE: FamilySpace = {
  id: 'space-ryan',
  name: "Ryan's Family Tree 🌳",
  description: 'A private family circle started by Ryan. Welcome!',
  coverUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&h=300&fit=crop',
  createdAt: new Date().toISOString().split('T')[0],
  memberCount: 1,
  inviteCode: 'RYAN-2026',
};

// ============================================================================
// Default Full Sample Data (for Demo mode)
// ============================================================================

const DEMO_SPACES: FamilySpace[] = [
  {
    id: 'space-1',
    name: 'Henderson-Walker Family 🌳',
    description: 'Our private family circle for stories, memories, and togetherness.',
    coverUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&h=300&fit=crop',
    createdAt: '2024-01-01',
    memberCount: 8,
    inviteCode: 'HW-7749',
  },
];

const DEMO_USERS: UserPersona[] = [
  {
    id: 'user-lily',
    email: 'lily@familytree.app',
    fullName: 'Lily Walker',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&auto=format',
    role: 'owner',
    claimedPersonId: '6',
  },
  {
    id: 'user-dad',
    email: 'michael.w@familytree.app',
    fullName: 'Michael Walker',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&auto=format',
    role: 'admin',
    claimedPersonId: '3',
  },
  {
    id: 'user-grandma',
    email: 'rose.h@familytree.app',
    fullName: 'Rose Henderson',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&auto=format',
    role: 'historian',
    claimedPersonId: '2',
  },
];

const DEMO_PEOPLE: Person[] = [
  {
    id: '1',
    familySpaceId: 'space-1',
    firstName: 'Henry',
    lastName: 'Henderson',
    preferredName: 'Grandpa Henry',
    gender: 'male',
    birthYear: '1940',
    birthDate: 'March 15',
    livingStatus: 'deceased',
    deathDate: 'October 12, 2022',
    bio: 'Loved woodworking and telling stories by the fire.',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad9cf4fc36b?w=120&h=120&fit=crop&auto=format',
    color: '#FFF4DD',
    ringColor: '#FFAA33',
    badges: ['memorial'],
    generation: 1,
  },
  {
    id: '2',
    familySpaceId: 'space-1',
    firstName: 'Rose',
    lastName: 'Henderson',
    preferredName: 'Grandma Rose',
    gender: 'female',
    birthYear: '1943',
    birthDate: 'June 22',
    livingStatus: 'living',
    bio: 'Famous for apple pie and warm hugs.',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&auto=format',
    color: '#FFF0F7',
    ringColor: '#F47BAA',
    badges: ['notes', 'birthday'],
    generation: 1,
  },
  {
    id: '3',
    familySpaceId: 'space-1',
    firstName: 'Michael',
    lastName: 'Walker',
    preferredName: 'Dad Michael',
    gender: 'male',
    birthYear: '1968',
    birthDate: 'September 8',
    livingStatus: 'living',
    bio: 'Civil engineer, loves hiking and puns.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&auto=format',
    color: '#E5F4FF',
    ringColor: '#5AADE0',
    badges: ['voice'],
    generation: 2,
  },
  {
    id: '4',
    familySpaceId: 'space-1',
    firstName: 'Sarah',
    lastName: 'Walker',
    preferredName: 'Mom Sarah',
    gender: 'female',
    birthYear: '1970',
    birthDate: 'November 30',
    livingStatus: 'living',
    bio: 'Artist and avid gardener.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&auto=format',
    color: '#E8F9F0',
    ringColor: '#52C78A',
    badges: ['birthday'],
    generation: 2,
  },
  {
    id: '6',
    familySpaceId: 'space-1',
    firstName: 'Lily',
    lastName: 'Walker',
    preferredName: 'Lily',
    gender: 'female',
    birthYear: '1995',
    birthDate: 'July 4',
    livingStatus: 'living',
    bio: 'Keeping the family stories alive.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&auto=format',
    color: '#FFF0EB',
    ringColor: '#FF7B54',
    badges: [],
    generation: 3,
  },
  {
    id: '7',
    familySpaceId: 'space-1',
    firstName: 'Ethan',
    lastName: 'Walker',
    preferredName: 'Ethan',
    gender: 'male',
    birthYear: '1998',
    birthDate: 'December 12',
    livingStatus: 'living',
    bio: 'Music producer and gamer.',
    avatarUrl: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=120&h=120&fit=crop&auto=format',
    color: '#FFF4DD',
    ringColor: '#FFAA33',
    badges: ['notes'],
    generation: 3,
  },
];

const DEMO_RELATIONSHIPS: Relationship[] = [
  { id: 'r1', familySpaceId: 'space-1', fromPersonId: '1', toPersonId: '2', category: 'union', relType: 'spouse' },
  { id: 'r2', familySpaceId: 'space-1', fromPersonId: '1', toPersonId: '4', category: 'lineage', relType: 'biological_parent' },
  { id: 'r3', familySpaceId: 'space-1', fromPersonId: '2', toPersonId: '4', category: 'lineage', relType: 'biological_parent' },
  { id: 'r4', familySpaceId: 'space-1', fromPersonId: '3', toPersonId: '4', category: 'union', relType: 'spouse' },
  { id: 'r5', familySpaceId: 'space-1', fromPersonId: '3', toPersonId: '6', category: 'lineage', relType: 'biological_parent' },
  { id: 'r6', familySpaceId: 'space-1', fromPersonId: '4', toPersonId: '6', category: 'lineage', relType: 'biological_parent' },
  { id: 'r7', familySpaceId: 'space-1', fromPersonId: '3', toPersonId: '7', category: 'lineage', relType: 'biological_parent' },
  { id: 'r8', familySpaceId: 'space-1', fromPersonId: '4', toPersonId: '7', category: 'lineage', relType: 'biological_parent' },
];

export type RelativeQuestionAnswer =
  | 'brother'
  | 'sister'
  | 'mother'
  | 'father'
  | 'wife'
  | 'husband'
  | 'partner'
  | 'son'
  | 'daughter'
  | 'grandmother'
  | 'grandfather'
  | 'cousin';

interface FamilyContextType {
  currentSpace: FamilySpace;
  familySpaces: FamilySpace[];
  currentUser: UserPersona;
  userPersonas: UserPersona[];
  people: Person[];
  relationships: Relationship[];
  notes: PersonNote[];
  memories: Memory[];
  events: FamilyEvent[];
  photoAlbums: PhotoAlbum[];
  voiceNotes: VoiceNote[];
  notifications: NotificationItem[];
  unreadNotificationCount: number;

  // Actions
  addPerson: (
    personData: Omit<Person, 'id' | 'familySpaceId'>,
    initialRelationships?: {
      targetPersonId: string;
      relType: RelationshipType;
      category: RelationshipCategory;
    }[]
  ) => { success: boolean; error?: string; person?: Person };
  updatePerson: (id: string, updates: Partial<Person>) => void;
  deletePerson: (id: string) => void;

  addRelationship: (
    fromPersonId: string,
    toPersonId: string,
    relType: RelationshipType,
    category: RelationshipCategory
  ) => { success: boolean; error?: string };
  deleteRelationship: (id: string) => void;

  addNote: (noteData: {
    personId: string;
    noteType: NoteType;
    visibility: VisibilityScope;
    title: string;
    content: string;
    color?: string;
  }) => void;
  deleteNote: (id: string) => void;

  addMemory: (memoryData: {
    title: string;
    description: string;
    date: string;
    emoji: string;
    taggedPersonIds: string[];
    color?: string;
  }) => void;

  addEvent: (eventData: {
    title: string;
    date: string;
    location: string;
    emoji: string;
    tasks?: string[];
  }) => void;
  toggleEventRSVP: (eventId: string, status?: 'attending' | 'maybe' | 'declined') => void;
  toggleEventTask: (eventId: string, taskId: string) => void;

  addPhotoAlbum: (title: string, description: string, coverUrl?: string) => void;
  uploadPhoto: (albumId: string, url: string, caption: string, taggedPersonIds: string[]) => void;

  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  setCurrentUserPersona: (user: UserPersona) => void;
  setCurrentSpace: (space: FamilySpace) => void;
  createFamilySpace: (name: string, description: string) => FamilySpace;
  joinFamilySpace: (inviteCode: string) => { success: boolean; message: string };

  // Questionnaire / Viral Invite Flow
  joinViaRelationshipQuestionnaire: (
    invitee: {
      firstName: string;
      lastName: string;
      gender: GenderType;
      birthYear: string;
      birthDate?: string;
      avatarUrl?: string;
      bio?: string;
    },
    senderPersonId: string,
    relationAnswer: RelativeQuestionAnswer
  ) => { success: boolean; person: Person; message: string };

  startFreshAsRyan: () => void;
  loadDemoFamily: () => void;
  resetToDefaults: () => void;
}

const FamilyContext = createContext<FamilyContextType | null>(null);

export const FamilyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const STORAGE_KEY = 'family_tree_state_fresh_v2';

  const loadInitialState = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Fallback
    }
    return null;
  };

  const initial = loadInitialState();

  // Default to Fresh Start with Ryan
  const [familySpaces, setFamilySpaces] = useState<FamilySpace[]>(
    initial?.familySpaces || [RYAN_FRESH_SPACE, ...DEMO_SPACES]
  );
  const [currentSpace, setCurrentSpaceState] = useState<FamilySpace>(
    initial?.currentSpace || RYAN_FRESH_SPACE
  );
  const [userPersonas, setUserPersonas] = useState<UserPersona[]>(
    initial?.userPersonas || [RYAN_FRESH_USER, ...DEMO_USERS]
  );
  const [currentUser, setCurrentUser] = useState<UserPersona>(
    initial?.currentUser || RYAN_FRESH_USER
  );

  const [people, setPeople] = useState<Person[]>(
    initial?.people || [RYAN_FRESH_PERSON]
  );
  const [relationships, setRelationships] = useState<Relationship[]>(
    initial?.relationships || []
  );
  const [notes, setNotes] = useState<PersonNote[]>(initial?.notes || []);
  const [memories, setMemories] = useState<Memory[]>(initial?.memories || []);
  const [events, setEvents] = useState<FamilyEvent[]>(initial?.events || []);
  const [photoAlbums, setPhotoAlbums] = useState<PhotoAlbum[]>(initial?.photoAlbums || []);
  const [voiceNotes] = useState<VoiceNote[]>(initial?.voiceNotes || []);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initial?.notifications || [
      {
        id: 'notif-welcome',
        recipientUserId: 'user-ryan',
        type: 'system',
        title: 'Welcome to your Family Space! 🌳',
        body: 'You are the first member! Send your invite link to relatives so they can choose how you are related.',
        deepLinkTab: 'tree',
        isRead: false,
        isUrgent: true,
        createdAt: 'Just now',
      },
    ]
  );

  // Sync state to local storage on mutation
  useEffect(() => {
    try {
      const stateToSave = {
        familySpaces,
        currentSpace,
        userPersonas,
        currentUser,
        people,
        relationships,
        notes,
        memories,
        events,
        photoAlbums,
        voiceNotes,
        notifications,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.error('Failed to save state to localStorage', e);
    }
  }, [
    familySpaces,
    currentSpace,
    userPersonas,
    currentUser,
    people,
    relationships,
    notes,
    memories,
    events,
    photoAlbums,
    voiceNotes,
    notifications,
  ]);

  const unreadNotificationCount = notifications.filter((n) => !n.isRead).length;

  const currentSpacePeople = people.filter((p) => p.familySpaceId === currentSpace.id);
  const currentSpaceRelationships = relationships.filter((r) => r.familySpaceId === currentSpace.id);

  // Actions
  const addPerson = (
    personData: Omit<Person, 'id' | 'familySpaceId'>,
    initialRelationships?: {
      targetPersonId: string;
      relType: RelationshipType;
      category: RelationshipCategory;
    }[]
  ) => {
    const newPersonId = `p-${Date.now()}`;
    const newPerson: Person = {
      ...personData,
      id: newPersonId,
      familySpaceId: currentSpace.id,
    };

    const newRelsToAdd: Relationship[] = [];
    if (initialRelationships && initialRelationships.length > 0) {
      for (const rel of initialRelationships) {
        const fromId =
          rel.category === 'lineage' && ['biological_parent', 'adoptive_parent', 'step_parent'].includes(rel.relType)
            ? rel.targetPersonId
            : newPersonId;
        const toId =
          rel.category === 'lineage' && ['biological_parent', 'adoptive_parent', 'step_parent'].includes(rel.relType)
            ? newPersonId
            : rel.targetPersonId;

        const validation = validateNewRelationship(fromId, toId, rel.relType, currentSpaceRelationships);
        if (!validation.valid) {
          return { success: false, error: validation.error };
        }

        newRelsToAdd.push({
          id: `rel-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          familySpaceId: currentSpace.id,
          fromPersonId: fromId,
          toPersonId: toId,
          category: rel.category,
          relType: rel.relType,
        });
      }
    }

    setPeople((prev) => [...prev, newPerson]);
    if (newRelsToAdd.length > 0) {
      setRelationships((prev) => [...prev, ...newRelsToAdd]);
    }

    // Update space count
    setFamilySpaces((prev) =>
      prev.map((s) => (s.id === currentSpace.id ? { ...s, memberCount: s.memberCount + 1 } : s))
    );

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      recipientUserId: currentUser.id,
      type: 'system',
      title: 'Relative Added to Tree 🌳',
      body: `${newPerson.firstName} ${newPerson.lastName} has joined our tree.`,
      deepLinkTab: 'tree',
      isRead: false,
      createdAt: 'Just now',
    };
    setNotifications((prev) => [newNotif, ...prev]);

    return { success: true, person: newPerson };
  };

  const updatePerson = (id: string, updates: Partial<Person>) => {
    setPeople((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deletePerson = (id: string) => {
    setPeople((prev) => prev.filter((p) => p.id !== id));
    setRelationships((prev) => prev.filter((r) => r.fromPersonId !== id && r.toPersonId !== id));
    setNotes((prev) => prev.filter((n) => n.personId !== id));
    setFamilySpaces((prev) =>
      prev.map((s) => (s.id === currentSpace.id ? { ...s, memberCount: Math.max(1, s.memberCount - 1) } : s))
    );
  };

  const addRelationship = (
    fromPersonId: string,
    toPersonId: string,
    relType: RelationshipType,
    category: RelationshipCategory
  ) => {
    const validation = validateNewRelationship(
      fromPersonId,
      toPersonId,
      relType,
      currentSpaceRelationships
    );

    if (!validation.valid) {
      return { success: false, error: validation.error };
    }

    const newRel: Relationship = {
      id: `rel-${Date.now()}`,
      familySpaceId: currentSpace.id,
      fromPersonId,
      toPersonId,
      category,
      relType,
    };

    setRelationships((prev) => [...prev, newRel]);
    return { success: true };
  };

  const deleteRelationship = (id: string) => {
    setRelationships((prev) => prev.filter((r) => r.id !== id));
  };

  // ============================================================================
  // Viral Relationship Questionnaire Join Algorithm
  // ============================================================================
  const joinViaRelationshipQuestionnaire = (
    inviteeData: {
      firstName: string;
      lastName: string;
      gender: GenderType;
      birthYear: string;
      birthDate?: string;
      avatarUrl?: string;
      bio?: string;
    },
    senderPersonId: string,
    relationAnswer: RelativeQuestionAnswer
  ) => {
    const sender = people.find((p) => p.id === senderPersonId);
    if (!sender) {
      return { success: false, person: null as any, message: 'Sender not found in the family tree.' };
    }

    const ringColors: Record<string, string> = {
      female: '#F47BAA',
      male: '#5AADE0',
      other: '#9B7FE8',
      unknown: '#FFAA33',
    };
    const bgColors: Record<string, string> = {
      female: '#FFF0F7',
      male: '#E5F4FF',
      other: '#F0ECFF',
      unknown: '#FFF4DD',
    };

    const newPersonId = `p-${Date.now()}`;
    let newGen = sender.generation;

    // Calculate generation offset based on relationship
    if (['mother', 'father', 'grandmother', 'grandfather'].includes(relationAnswer)) {
      newGen = ['grandmother', 'grandfather'].includes(relationAnswer)
        ? Math.max(1, sender.generation - 2)
        : Math.max(1, sender.generation - 1);
    } else if (['son', 'daughter'].includes(relationAnswer)) {
      newGen = sender.generation + 1;
    } else {
      // Brother, Sister, Wife, Husband, Partner, Cousin share generation
      newGen = sender.generation;
    }

    const newPerson: Person = {
      id: newPersonId,
      familySpaceId: currentSpace.id,
      firstName: inviteeData.firstName.trim(),
      lastName: inviteeData.lastName.trim() || sender.lastName,
      preferredName: inviteeData.firstName.trim(),
      gender: inviteeData.gender,
      birthYear: inviteeData.birthYear || '1995',
      birthDate: inviteeData.birthDate || 'Jan 1',
      livingStatus: 'living',
      bio: inviteeData.bio || `Joined ${currentSpace.name} via invite from ${sender.firstName}.`,
      avatarUrl:
        inviteeData.avatarUrl ||
        (inviteeData.gender === 'female'
          ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&auto=format'
          : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&auto=format'),
      color: bgColors[inviteeData.gender] || '#FFF0EB',
      ringColor: ringColors[inviteeData.gender] || '#FF7B54',
      badges: [],
      generation: newGen,
    };

    const newRels: Relationship[] = [];

    // Graph Construction based on Questionnaire answer:
    if (relationAnswer === 'mother' || relationAnswer === 'father') {
      // Invitee is Parent of Sender (e.g. Sarah is Mother of Ryan)
      newRels.push({
        id: `rel-${Date.now()}-1`,
        familySpaceId: currentSpace.id,
        fromPersonId: newPersonId,
        toPersonId: sender.id,
        category: 'lineage',
        relType: 'biological_parent',
      });

      // Auto-connect to Sender's siblings if any exist in the tree!
      const senderSiblings = relationships
        .filter((r) => r.fromPersonId === sender.id || r.toPersonId === sender.id)
        .filter((r) => r.relType === 'sibling')
        .map((r) => (r.fromPersonId === sender.id ? r.toPersonId : r.fromPersonId));

      senderSiblings.forEach((sibId, idx) => {
        newRels.push({
          id: `rel-${Date.now()}-sib-${idx}`,
          familySpaceId: currentSpace.id,
          fromPersonId: newPersonId,
          toPersonId: sibId,
          category: 'lineage',
          relType: 'biological_parent',
        });
      });
    } else if (relationAnswer === 'brother' || relationAnswer === 'sister') {
      // Invitee is Brother/Sister of Sender (e.g. Ethan is Brother of Ryan)
      // Check if Sender already has parents in the tree!
      const senderParents = relationships
        .filter((r) => r.toPersonId === sender.id && r.category === 'lineage')
        .map((r) => r.fromPersonId);

      if (senderParents.length > 0) {
        // Link to the same parents!
        senderParents.forEach((parentId, idx) => {
          newRels.push({
            id: `rel-${Date.now()}-parent-${idx}`,
            familySpaceId: currentSpace.id,
            fromPersonId: parentId,
            toPersonId: newPersonId,
            category: 'lineage',
            relType: 'biological_parent',
          });
        });
      } else {
        // Create direct sibling edge
        newRels.push({
          id: `rel-${Date.now()}-sib`,
          familySpaceId: currentSpace.id,
          fromPersonId: sender.id,
          toPersonId: newPersonId,
          category: 'lineage',
          relType: 'sibling',
        });
      }
    } else if (relationAnswer === 'wife' || relationAnswer === 'husband' || relationAnswer === 'partner') {
      // Invitee is Spouse of Sender (e.g. Michael is Husband of Sarah)
      newRels.push({
        id: `rel-${Date.now()}-spouse`,
        familySpaceId: currentSpace.id,
        fromPersonId: newPersonId,
        toPersonId: sender.id,
        category: 'union',
        relType: 'spouse',
      });

      // SMART GRAPH INFERENCE:
      // If Sender (e.g. Mom Sarah) already has children in the tree (e.g. Ryan, Ethan),
      // Dad Michael is automatically co-parent of those children!
      const senderChildren = getChildren(sender.id, relationships);
      senderChildren.forEach((childId, idx) => {
        newRels.push({
          id: `rel-${Date.now()}-coparent-${idx}`,
          familySpaceId: currentSpace.id,
          fromPersonId: newPersonId,
          toPersonId: childId,
          category: 'lineage',
          relType: 'biological_parent',
        });
      });
    } else if (relationAnswer === 'son' || relationAnswer === 'daughter') {
      // Invitee is Child of Sender
      newRels.push({
        id: `rel-${Date.now()}-child`,
        familySpaceId: currentSpace.id,
        fromPersonId: sender.id,
        toPersonId: newPersonId,
        category: 'lineage',
        relType: 'biological_parent',
      });

      // If Sender has a spouse, link spouse as second parent
      const senderSpouses = relationships
        .filter((r) => r.category === 'union' && ['spouse', 'partner'].includes(r.relType))
        .filter((r) => r.fromPersonId === sender.id || r.toPersonId === sender.id)
        .map((r) => (r.fromPersonId === sender.id ? r.toPersonId : r.fromPersonId));

      if (senderSpouses.length > 0) {
        newRels.push({
          id: `rel-${Date.now()}-child-spouse`,
          familySpaceId: currentSpace.id,
          fromPersonId: senderSpouses[0],
          toPersonId: newPersonId,
          category: 'lineage',
          relType: 'biological_parent',
        });
      }
    } else {
      // Fallback relative link
      newRels.push({
        id: `rel-${Date.now()}-social`,
        familySpaceId: currentSpace.id,
        fromPersonId: sender.id,
        toPersonId: newPersonId,
        category: 'social',
        relType: 'chosen_family',
      });
    }

    setPeople((prev) => [...prev, newPerson]);
    setRelationships((prev) => [...prev, ...newRels]);

    // Create a new User Persona for the joiner so user can switch to them!
    const newPersona: UserPersona = {
      id: `user-${newPersonId}`,
      email: `${inviteeData.firstName.toLowerCase()}@familytree.app`,
      fullName: `${newPerson.firstName} ${newPerson.lastName}`,
      avatarUrl: newPerson.avatarUrl,
      role: 'member',
      claimedPersonId: newPerson.id,
    };
    setUserPersonas((prev) => [...prev, newPersona]);

    // Update space count
    setFamilySpaces((prev) =>
      prev.map((s) => (s.id === currentSpace.id ? { ...s, memberCount: s.memberCount + 1 } : s))
    );

    // Notify current space
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      recipientUserId: currentUser.id,
      type: 'system',
      title: `${newPerson.firstName} Joined the Tree! 🎉`,
      body: `${newPerson.firstName} answered the questionnaire and connected as ${sender.firstName}'s ${relationAnswer}.`,
      deepLinkTab: 'tree',
      isRead: false,
      isUrgent: true,
      createdAt: 'Just now',
    };
    setNotifications((prev) => [notif, ...prev]);

    return {
      success: true,
      person: newPerson,
      message: `Welcome ${newPerson.firstName}! You have been connected to ${sender.firstName} as their ${relationAnswer}.`,
    };
  };

  const startFreshAsRyan = () => {
    setFamilySpaces([RYAN_FRESH_SPACE, ...DEMO_SPACES]);
    setCurrentSpaceState(RYAN_FRESH_SPACE);
    setUserPersonas([RYAN_FRESH_USER, ...DEMO_USERS]);
    setCurrentUser(RYAN_FRESH_USER);
    setPeople([RYAN_FRESH_PERSON]);
    setRelationships([]);
    setNotes([]);
    setMemories([]);
    setEvents([]);
    setPhotoAlbums([]);
    setNotifications([
      {
        id: 'notif-welcome',
        recipientUserId: 'user-ryan',
        type: 'system',
        title: 'Welcome to your Family Space! 🌳',
        body: 'You are the only member in the tree right now. Share your invite link with your brother, mom, and dad to see your tree grow!',
        deepLinkTab: 'tree',
        isRead: false,
        isUrgent: true,
        createdAt: 'Just now',
      },
    ]);
  };

  const loadDemoFamily = () => {
    setFamilySpaces(DEMO_SPACES);
    setCurrentSpaceState(DEMO_SPACES[0]);
    setUserPersonas(DEMO_USERS);
    setCurrentUser(DEMO_USERS[0]);
    setPeople(DEMO_PEOPLE);
    setRelationships(DEMO_RELATIONSHIPS);
  };

  const addNote = (noteData: {
    personId: string;
    noteType: NoteType;
    visibility: VisibilityScope;
    title: string;
    content: string;
    color?: string;
  }) => {
    const newNote: PersonNote = {
      id: `note-${Date.now()}`,
      familySpaceId: currentSpace.id,
      authorUserId: currentUser.id,
      authorName: currentUser.fullName.split(' ')[0],
      personId: noteData.personId,
      noteType: noteData.noteType,
      visibility: noteData.visibility,
      title: noteData.title,
      content: noteData.content,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      color: noteData.color || '#FFF4DD',
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const addMemory = (memoryData: {
    title: string;
    description: string;
    date: string;
    emoji: string;
    taggedPersonIds: string[];
    color?: string;
  }) => {
    const newMemory: Memory = {
      id: `mem-${Date.now()}`,
      familySpaceId: currentSpace.id,
      authorUserId: currentUser.id,
      authorName: currentUser.fullName.split(' ')[0],
      title: memoryData.title,
      description: memoryData.description,
      date: memoryData.date,
      emoji: memoryData.emoji || '✨',
      taggedPersonIds: memoryData.taggedPersonIds,
      color: memoryData.color || '#E8F9F0',
    };
    setMemories((prev) => [newMemory, ...prev]);
  };

  const addEvent = (eventData: {
    title: string;
    date: string;
    location: string;
    emoji: string;
    tasks?: string[];
  }) => {
    const newEvent: FamilyEvent = {
      id: `e-${Date.now()}`,
      familySpaceId: currentSpace.id,
      title: eventData.title,
      date: eventData.date,
      location: eventData.location,
      emoji: eventData.emoji || '🗓',
      tasks: (eventData.tasks || []).map((t, idx) => ({
        id: `t-${Date.now()}-${idx}`,
        title: t,
        isCompleted: false,
      })),
      color: '#FFF0F7',
      ringColor: '#F47BAA',
      attendeesCount: 1,
      userRsvpStatus: 'attending',
    };
    setEvents((prev) => [newEvent, ...prev]);
  };

  const toggleEventRSVP = (eventId: string, status?: 'attending' | 'maybe' | 'declined') => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === eventId) {
          const nextStatus =
            status || (e.userRsvpStatus === 'attending' ? 'declined' : 'attending');
          const countChange =
            nextStatus === 'attending' && e.userRsvpStatus !== 'attending'
              ? 1
              : nextStatus !== 'attending' && e.userRsvpStatus === 'attending'
              ? -1
              : 0;
          return {
            ...e,
            userRsvpStatus: nextStatus,
            attendeesCount: Math.max(1, e.attendeesCount + countChange),
          };
        }
        return e;
      })
    );
  };

  const toggleEventTask = (eventId: string, taskId: string) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === eventId) {
          return {
            ...e,
            tasks: e.tasks.map((t) => (t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t)),
          };
        }
        return e;
      })
    );
  };

  const addPhotoAlbum = (title: string, description: string, coverUrl?: string) => {
    const newAlbum: PhotoAlbum = {
      id: `p-${Date.now()}`,
      familySpaceId: currentSpace.id,
      title,
      description,
      coverUrl:
        coverUrl ||
        'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=300&h=300&fit=crop&auto=format',
      count: 0,
    };
    setPhotoAlbums((prev) => [...prev, newAlbum]);
  };

  const uploadPhoto = (albumId: string, url: string, caption: string, taggedPersonIds: string[]) => {
    setPhotoAlbums((prev) =>
      prev.map((a) => (a.id === albumId ? { ...a, count: a.count + 1 } : a))
    );
    if (caption) {
      addMemory({
        title: `New Photo: ${caption}`,
        description: `Added to family photo archive by ${currentUser.fullName}.`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        emoji: '📸',
        taggedPersonIds,
        color: '#E5F4FF',
      });
    }
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const setCurrentUserPersona = (user: UserPersona) => {
    setCurrentUser(user);
  };

  const setCurrentSpace = (space: FamilySpace) => {
    setCurrentSpaceState(space);
  };

  const createFamilySpace = (name: string, description: string): FamilySpace => {
    const newSpace: FamilySpace = {
      id: `space-${Date.now()}`,
      name,
      description,
      coverUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=300&fit=crop',
      createdAt: new Date().toISOString().split('T')[0],
      memberCount: 1,
      inviteCode: `FT-${Math.floor(1000 + Math.random() * 9000)}`,
    };
    setFamilySpaces((prev) => [...prev, newSpace]);
    setCurrentSpaceState(newSpace);
    return newSpace;
  };

  const joinFamilySpace = (inviteCode: string) => {
    const found = familySpaces.find((s) => s.inviteCode.toUpperCase() === inviteCode.trim().toUpperCase());
    if (found) {
      setCurrentSpaceState(found);
      return { success: true, message: `Successfully connected to ${found.name}!` };
    }
    return { success: false, message: 'Invalid or expired invite code.' };
  };

  const resetToDefaults = () => {
    startFreshAsRyan();
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <FamilyContext.Provider
      value={{
        currentSpace,
        familySpaces,
        currentUser,
        userPersonas,
        people: currentSpacePeople,
        relationships: currentSpaceRelationships,
        notes,
        memories,
        events,
        photoAlbums,
        voiceNotes,
        notifications,
        unreadNotificationCount,
        addPerson,
        updatePerson,
        deletePerson,
        addRelationship,
        deleteRelationship,
        addNote,
        deleteNote,
        addMemory,
        addEvent,
        toggleEventRSVP,
        toggleEventTask,
        addPhotoAlbum,
        uploadPhoto,
        markNotificationRead,
        markAllNotificationsRead,
        setCurrentUserPersona,
        setCurrentSpace,
        createFamilySpace,
        joinFamilySpace,
        joinViaRelationshipQuestionnaire,
        startFreshAsRyan,
        loadDemoFamily,
        resetToDefaults,
      }}
    >
      {children}
    </FamilyContext.Provider>
  );
};

export const useFamily = () => {
  const context = useContext(FamilyContext);
  if (!context) {
    throw new Error('useFamily must be used within a FamilyProvider');
  }
  return context;
};
