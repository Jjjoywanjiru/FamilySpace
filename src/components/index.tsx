import React, { useState } from 'react';
import type {
  Person,
  Memory,
  FamilyEvent,
  UpcomingBirthday,
  VoiceNote,
  PersonNote,
} from '../types';

// ─── Minimal Clean SVG Icons ──────────────────────────────────────────────────
export function IconTree({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-7" />
      <path d="M9 18h6" />
      <path d="M12 2a5 5 0 0 0-5 5c0 2 1.5 3.5 3 4.5V15h4v-3.5c1.5-1 3-2.5 3-4.5a5 5 0 0 0-5-5z" />
    </svg>
  );
}

export function IconHome({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export function IconUser({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function IconBell({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

export function IconCalendar({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

export function IconHeart({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

// ─── Avatar ──────────────────────────────────────────────────────────────────
interface AvatarProps {
  src: string;
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  ringColor?: string;
}

export function Avatar({ src, name, size = 'md', ringColor }: AvatarProps) {
  const sizes = { sm: 'w-9 h-9', md: 'w-12 h-12', lg: 'w-16 h-16', xl: 'w-24 h-24' };
  return (
    <div
      className={`${sizes[size]} rounded-full overflow-hidden flex-shrink-0 bg-peach-dark`}
      style={
        ringColor
          ? {
              border: `3px solid ${ringColor}`,
              boxShadow: `0 0 0 2px white, 0 4px 12px ${ringColor}50`,
            }
          : {}
      }
    >
      <img src={src} alt={name} className="w-full h-full object-cover" />
    </div>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────
interface BadgeProps {
  label: string;
  color?: string;
  bg?: string;
  dot?: boolean;
}

export function Badge({ label, color = '#FF7B54', bg = '#FFF0EB', dot }: BadgeProps) {
  return (
    <span
      className="inline-flex items-center gap-1 text-[11px] font-bold rounded-full px-2 py-0.5"
      style={{ color, backgroundColor: bg }}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />}
      {label}
    </span>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  className?: string;
  bg?: string;
  style?: React.CSSProperties;
}

export function Card({ children, className = '', bg = '#FFFBF5', style }: CardProps) {
  return (
    <div
      className={`rounded-3xl p-4 ${className}`}
      style={{ backgroundColor: bg, boxShadow: '0 2px 16px rgba(61,35,20,0.07)', ...style }}
    >
      {children}
    </div>
  );
}

// ─── SectionHeader ────────────────────────────────────────────────────────────
interface SectionHeaderProps {
  title: string;
  action?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, action, onAction }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="font-display text-xl text-brown">{title}</h2>
      {action && (
        <button
          onClick={onAction}
          className="text-xs font-bold text-coral bg-coral-light rounded-full px-3 py-1 active:scale-95 transition-transform"
        >
          {action}
        </button>
      )}
    </div>
  );
}

// ─── NotificationBell ─────────────────────────────────────────────────────────
interface NotificationBellProps {
  count: number;
  onClick?: () => void;
}

export function NotificationBell({ count, onClick }: NotificationBellProps) {
  return (
    <button
      onClick={onClick}
      className="relative w-9 h-9 rounded-full bg-white flex items-center justify-center text-brown active:scale-95 transition-transform border border-[#FFE2C8] shadow-xs"
    >
      <IconBell className="w-4 h-4 text-brown" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-coral rounded-full flex items-center justify-center text-[9px] font-bold text-white shadow-xs">
          {count}
        </span>
      )}
    </button>
  );
}

// ─── PersonNode (Tree Node) ───────────────────────────────────────────────────
interface PersonNodeProps {
  member: Person;
  isMe?: boolean;
  relationshipLabel?: string;
  onClick: (m: Person) => void;
}

export function PersonNode({ member, isMe, relationshipLabel, onClick }: PersonNodeProps) {
  const isDeceased = member.livingStatus === 'deceased';

  return (
    <button
      onClick={() => onClick(member)}
      className="flex flex-col items-center gap-1 group cursor-pointer"
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <div className="relative">
        <div
          className="w-16 h-16 rounded-full overflow-hidden bg-peach-dark transition-transform group-active:scale-95"
          style={{
            border: `3px solid ${member.ringColor || '#FF7B54'}`,
            boxShadow: `0 4px 14px ${(member.ringColor || '#FF7B54')}40`,
          }}
        >
          <img
            src={member.avatarUrl}
            alt={member.preferredName || member.firstName}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Small subtle status tags */}
        {isDeceased && (
          <span className="absolute -top-1 -right-1 bg-brown/80 text-white text-[8px] font-bold rounded-full px-1.5 py-0.5 leading-none shadow-xs">
            MEM
          </span>
        )}

        {isMe && (
          <span className="absolute -bottom-1 -left-1 bg-coral text-white text-[8px] font-bold rounded-full px-1.5 py-0.5 leading-none shadow-xs">
            YOU
          </span>
        )}
      </div>

      <div className="text-center max-w-[76px]">
        <p className="text-[11px] font-bold text-brown leading-tight truncate">
          {member.preferredName || member.firstName}
        </p>
        <p className="text-[9px] text-muted leading-tight truncate">
          {relationshipLabel || member.lastName}
        </p>
      </div>
    </button>
  );
}

// ─── BirthdayCard ─────────────────────────────────────────────────────────────
interface BirthdayCardProps {
  birthday: UpcomingBirthday;
  onView?: () => void;
}

export function BirthdayCard({ birthday, onView }: BirthdayCardProps) {
  const urgent = birthday.daysLeft <= 7;
  return (
    <div
      className="flex-shrink-0 w-40 rounded-3xl p-3.5 flex flex-col items-center gap-2 cursor-pointer transition-transform active:scale-98 border border-[#FFE2C8]/60"
      style={{
        backgroundColor: '#FFFBF5',
        boxShadow: '0 2px 14px rgba(61,35,20,0.06)',
      }}
      onClick={onView}
    >
      <div
        className="w-14 h-14 rounded-full overflow-hidden border-2"
        style={{ borderColor: urgent ? '#F47BAA' : '#52C78A' }}
      >
        <img src={birthday.image} alt={birthday.name} className="w-full h-full object-cover" />
      </div>
      <div className="text-center">
        <p className="font-bold text-brown text-xs leading-tight truncate max-w-[130px]">{birthday.name}</p>
        <p className="text-[11px] text-muted font-medium mt-0.5">{birthday.date}</p>
      </div>
      <div
        className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
        style={{
          background: urgent ? '#F47BAA' : '#52C78A',
          color: 'white',
        }}
      >
        {birthday.daysLeft === 0
          ? 'Today'
          : urgent
          ? `${birthday.daysLeft} days`
          : `in ${birthday.daysLeft}d`}
      </div>
    </div>
  );
}

// ─── EventCard ────────────────────────────────────────────────────────────────
interface EventCardProps {
  event: FamilyEvent;
  onToggleRSVP?: (id: string) => void;
  onToggleTask?: (eventId: string, taskId: string) => void;
}

export function EventCard({ event, onToggleRSVP, onToggleTask }: EventCardProps) {
  const isGoing = event.userRsvpStatus === 'attending';

  return (
    <div
      className="rounded-3xl p-4 mb-3 border border-[#FFE2C8]"
      style={{ backgroundColor: event.color || '#FFF4DD', boxShadow: '0 2px 14px rgba(61,35,20,0.06)' }}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h3 className="font-display text-base text-brown leading-tight mb-1">{event.title}</h3>
          <p className="text-xs text-brown-mid font-semibold">{event.date}</p>
          <p className="text-[11px] text-muted">Location: {event.location}</p>
        </div>
        <button
          onClick={() => onToggleRSVP && onToggleRSVP(event.id)}
          className="flex-shrink-0 rounded-2xl px-3 py-1.5 text-xs font-bold text-white transition-transform active:scale-95 shadow-xs"
          style={{ backgroundColor: isGoing ? '#52C78A' : event.ringColor || '#FF7B54' }}
        >
          {isGoing ? 'Going' : 'RSVP'}
        </button>
      </div>

      {event.tasks && event.tasks.length > 0 && (
        <div className="bg-white/70 rounded-2xl p-3">
          <p className="text-[10px] font-bold text-muted uppercase tracking-wide mb-1.5">
            Planning Checklist ({event.tasks.filter((t) => t.isCompleted).length}/{event.tasks.length})
          </p>
          <div className="flex flex-col gap-1.5">
            {event.tasks.map((t) => (
              <div
                key={t.id}
                onClick={() => onToggleTask && onToggleTask(event.id, t.id)}
                className="flex items-center gap-2 cursor-pointer select-none"
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                    t.isCompleted ? 'bg-mint border-mint text-white text-[8px] font-bold' : 'border-[#FFB59D]'
                  }`}
                >
                  {t.isCompleted && '✓'}
                </div>
                <span
                  className={`text-xs ${
                    t.isCompleted ? 'line-through text-muted' : 'text-brown-mid font-medium'
                  }`}
                >
                  {t.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MemoryCard ───────────────────────────────────────────────────────────────
interface MemoryCardProps {
  memory: Memory;
}

export function MemoryCard({ memory }: MemoryCardProps) {
  return (
    <div
      className="rounded-3xl p-4 mb-3 border border-[#FFE2C8]/60"
      style={{ backgroundColor: memory.color || '#E8F9F0', boxShadow: '0 2px 14px rgba(61,35,20,0.06)' }}
    >
      <div className="flex-1 min-w-0">
        <h3 className="font-display text-base text-brown leading-tight mb-1">{memory.title}</h3>
        <p className="text-xs text-brown-mid leading-relaxed mb-2">{memory.description}</p>
        <div className="flex items-center gap-2 flex-wrap text-[10px] text-muted">
          <span>{memory.date}</span>
          <span>•</span>
          <span className="font-bold">by {memory.authorName}</span>
        </div>
      </div>
    </div>
  );
}

// ─── VoiceNoteCard ────────────────────────────────────────────────────────────
interface VoiceNoteCardProps {
  note: VoiceNote;
}

export function VoiceNoteCard({ note }: VoiceNoteCardProps) {
  const [playing, setPlaying] = useState(false);
  return (
    <div
      className="rounded-3xl p-4 mb-3 bg-sky-light border border-sky-soft/40"
      style={{ boxShadow: '0 2px 12px rgba(90,173,224,0.12)' }}
    >
      <div className="flex items-center gap-3 mb-3">
        <button
          onClick={() => setPlaying(!playing)}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 transition-transform active:scale-95 shadow-xs"
          style={{ backgroundColor: '#5AADE0' }}
        >
          {playing ? 'II' : '▶'}
        </button>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-brown text-sm leading-tight truncate">{note.title}</p>
          <p className="text-xs text-muted">
            {note.date} · {note.duration}
          </p>
        </div>
      </div>
      <div className="flex items-end gap-0.5 h-6">
        {note.bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-full transition-all duration-300"
            style={{
              height: `${playing ? h * 0.8 : Math.max(h * 0.3, 3)}px`,
              backgroundColor: playing ? '#5AADE0' : '#93C9F0',
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── NoteCard ─────────────────────────────────────────────────────────────────
interface NoteCardProps {
  note: PersonNote;
  onDelete?: (id: string) => void;
}

export function NoteCard({ note, onDelete }: NoteCardProps) {
  return (
    <div
      className="rounded-3xl p-4 mb-3 relative group border border-[#FFE2C8]"
      style={{ backgroundColor: note.color || '#FFF4DD', boxShadow: '0 2px 12px rgba(61,35,20,0.06)' }}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <h3 className="font-bold text-brown text-sm">{note.title}</h3>
        {onDelete && (
          <button
            onClick={() => onDelete(note.id)}
            className="text-muted hover:text-red-500 text-xs font-bold px-1.5"
            title="Delete note"
          >
            ✕
          </button>
        )}
      </div>
      <p className="text-xs text-brown-mid leading-relaxed mb-2">{note.content}</p>
      <div className="flex items-center justify-between text-[10px] text-muted font-semibold">
        <span>
          {note.date} · by {note.authorName}
        </span>
        {note.visibility === 'private' && (
          <span className="bg-white/80 px-2 py-0.5 rounded-full text-brown font-bold">Private</span>
        )}
      </div>
    </div>
  );
}

// ─── BottomSheet ──────────────────────────────────────────────────────────────
interface BottomSheetProps {
  person: Person | null;
  onClose: () => void;
  onViewProfile: (p: Person) => void;
  onAddNote?: (p: Person) => void;
  onConnectRelationship?: (p: Person) => void;
}

export function BottomSheet({
  person,
  onClose,
  onViewProfile,
  onAddNote,
  onConnectRelationship,
}: BottomSheetProps) {
  if (!person) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-40 backdrop-blur-xs"
        onClick={onClose}
      />
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-50 rounded-t-[32px] overflow-hidden animate-slide-up"
        style={{ backgroundColor: '#FFFBF5', boxShadow: '0 -8px 40px rgba(61,35,20,0.15)' }}
      >
        <div className="px-6 pt-4 pb-8">
          <div className="w-10 h-1.5 bg-peach-dark rounded-full mx-auto mb-5" />

          <div className="flex items-center gap-4 mb-4">
            <Avatar
              src={person.avatarUrl}
              name={person.preferredName || person.firstName}
              size="lg"
              ringColor={person.ringColor}
            />
            <div>
              <h3 className="font-display text-2xl text-brown">
                {person.preferredName || `${person.firstName} ${person.lastName}`}
              </h3>
              <p className="text-sm font-bold" style={{ color: person.ringColor }}>
                Generation {person.generation} {person.livingStatus === 'deceased' ? '· Memorial' : ''}
              </p>
              <p className="text-xs text-muted">
                Born {person.birthDate || 'Unknown'}, {person.birthYear}
              </p>
            </div>
          </div>

          <p className="text-sm text-brown-mid leading-relaxed mb-5">{person.bio}</p>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => onAddNote && onAddNote(person)}
              className="flex flex-col items-center gap-1 rounded-2xl p-3 transition-transform active:scale-95 bg-[#FFF0EB] border border-coral-soft/30"
            >
              <span className="text-xs font-bold text-coral">
                {person.livingStatus === 'deceased' ? 'Tribute' : 'Add Note'}
              </span>
            </button>
            <button
              onClick={() => onConnectRelationship && onConnectRelationship(person)}
              className="flex flex-col items-center gap-1 rounded-2xl p-3 transition-transform active:scale-95 bg-[#E8F9F0] border border-mint-soft/30"
            >
              <span className="text-xs font-bold text-mint">Connect</span>
            </button>
            <button
              onClick={() => onViewProfile(person)}
              className="flex flex-col items-center gap-1 rounded-2xl p-3 transition-transform active:scale-95 bg-[#E5F4FF] border border-sky-soft/30"
            >
              <span className="text-xs font-bold text-sky">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── TabBar (App Navigation) ──────────────────────────────────────────────────
interface TabBarProps {
  active: string;
  onChange: (tab: string) => void;
}

const tabs = [
  { id: 'tree', label: 'Tree', icon: IconTree },
  { id: 'space', label: 'Space', icon: IconHome },
  { id: 'profile', label: 'Profile', icon: IconUser },
];

export function TabBar({ active, onChange }: TabBarProps) {
  return (
    <div
      className="h-16 flex items-center justify-around px-4"
      style={{
        backgroundColor: '#FFFBF5',
        borderTop: '2px solid #FFE2C8',
        boxShadow: '0 -4px 20px rgba(61,35,20,0.06)',
      }}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        const IconComponent = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className="flex flex-col items-center gap-1 flex-1 transition-transform active:scale-90"
          >
            <div
              className={`w-10 h-7 rounded-xl flex items-center justify-center transition-all ${
                isActive ? 'bg-[#FF7B54] text-white shadow-xs' : 'text-[#B08070]'
              }`}
            >
              <IconComponent className="w-4 h-4" />
            </div>
            <span
              className="text-[10px] font-bold"
              style={{ color: isActive ? '#FF7B54' : '#B08070' }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
