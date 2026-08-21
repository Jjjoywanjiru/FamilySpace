// ============================================================================
// Domain Types for Family Tree App (Phase 1)
// ============================================================================

export type GenderType = 'male' | 'female' | 'other' | 'unknown';
export type LivingStatus = 'living' | 'deceased' | 'unknown';
export type FamilyRole = 'owner' | 'admin' | 'historian' | 'member' | 'viewer' | 'minor' | 'guest';
export type MemberStatus = 'pending' | 'active' | 'suspended' | 'rejected';

export type RelationshipCategory = 'lineage' | 'union' | 'social';

export type RelationshipType =
  | 'biological_parent'
  | 'adoptive_parent'
  | 'foster_parent'
  | 'step_parent'
  | 'legal_guardian'
  | 'spouse'
  | 'partner'
  | 'ex_spouse'
  | 'sibling'
  | 'half_sibling'
  | 'chosen_family'
  | 'unknown';

export interface Person {
  id: string;
  familySpaceId: string;
  claimedByUserId?: string; // Linked user account
  firstName: string;
  middleName?: string;
  lastName: string;
  maidenName?: string;
  preferredName?: string;
  nickname?: string;
  gender: GenderType;
  birthDate?: string; // e.g. "1995-07-04" or "July 4"
  birthYear: string;  // e.g. "1995"
  birthPlace?: string;
  livingStatus: LivingStatus;
  deathDate?: string;
  deathPlace?: string;
  bio: string;
  avatarUrl: string;
  color: string;
  ringColor: string;
  badges: ('birthday' | 'notes' | 'voice' | 'memorial')[];
  generation: number; // 1 = Grandparents, 2 = Parents/Aunts, 3 = Kids/Cousins, etc.
  isPrivateBranch?: boolean;
}

export interface Relationship {
  id: string;
  familySpaceId: string;
  fromPersonId: string; // Parent or Partner A
  toPersonId: string;   // Child or Partner B
  category: RelationshipCategory;
  relType: RelationshipType;
  isBiological?: boolean;
  isLegal?: boolean;
  startDate?: string;
  endDate?: string;
  notes?: string;
}

export type NoteType = 'general' | 'memory' | 'tribute' | 'question';
export type VisibilityScope = 'family' | 'branch' | 'private';

export interface PersonNote {
  id: string;
  personId: string;
  familySpaceId: string;
  authorUserId: string;
  authorName: string;
  noteType: NoteType;
  visibility: VisibilityScope;
  title: string;
  content: string;
  date: string;
  color: string;
  isPinned?: boolean;
}

export interface Memory {
  id: string;
  familySpaceId: string;
  authorUserId: string;
  authorName: string;
  title: string;
  description: string;
  date: string;
  emoji: string;
  taggedPersonIds: string[];
  color: string;
  photoUrl?: string;
}

export interface VoiceNote {
  id: string;
  personId: string;
  title: string;
  duration: string;
  date: string;
  bars: number[];
  audioUrl?: string;
}

export interface TimelineEvent {
  id?: string;
  year: string;
  event: string;
  emoji: string;
  date?: string;
}

export interface PhotoAlbum {
  id: string;
  familySpaceId: string;
  title: string;
  description?: string;
  coverUrl: string;
  count: number;
  isPrivate?: boolean;
}

export interface MediaItem {
  id: string;
  familySpaceId: string;
  albumId?: string;
  uploaderUserId: string;
  url: string;
  thumbnailUrl: string;
  caption?: string;
  taggedPersonIds: string[];
  capturedAt?: string;
  locationName?: string;
}

export interface EventTask {
  id: string;
  title: string;
  assignedToName?: string;
  isCompleted: boolean;
}

export interface FamilyEvent {
  id: string;
  familySpaceId: string;
  title: string;
  date: string;
  time?: string;
  location: string;
  emoji: string;
  tasks: EventTask[];
  color: string;
  ringColor: string;
  attendeesCount: number;
  userRsvpStatus: 'attending' | 'maybe' | 'declined' | 'unanswered';
}

export interface UpcomingBirthday {
  memberId: string;
  name: string;
  date: string;
  daysLeft: number;
  image: string;
  turningAge?: number;
}

export interface NotificationItem {
  id: string;
  recipientUserId: string;
  type: 'birthday' | 'memory' | 'event' | 'note' | 'join_request' | 'system';
  title: string;
  body: string;
  deepLinkTab: 'tree' | 'space' | 'profile';
  deepLinkTargetId?: string;
  isRead: boolean;
  isUrgent?: boolean;
  createdAt: string;
}

export interface FamilySpace {
  id: string;
  name: string;
  description: string;
  coverUrl?: string;
  createdAt: string;
  memberCount: number;
  inviteCode: string;
}

export interface UserPersona {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string;
  role: FamilyRole;
  claimedPersonId?: string; // id of the Person in the active tree
}
