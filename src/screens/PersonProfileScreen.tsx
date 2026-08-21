import { useState, useMemo } from 'react';
import { useFamily } from '../store/FamilyContext';
import type { Person } from '../types';
import { Avatar, MemoryCard, VoiceNoteCard, NoteCard } from '../components';
import { generatePersonTimeline } from '../utils/dateUtils';
import { getParents, getChildren, getSpouses, getSiblings } from '../utils/graphEngine';
import { AddNoteModal } from '../components/modals/AddNoteModal';
import { AddMemoryModal } from '../components/modals/AddMemoryModal';
import { UploadPhotoModal } from '../components/modals/UploadPhotoModal';

interface PersonProfileScreenProps {
  person: Person;
  onBack?: () => void;
  onSelectRelative?: (p: Person) => void;
}

const TABS = ['Memories', 'Photos', 'Notes', 'Voice Notes', 'Timeline', 'Family Links'];

export default function PersonProfileScreen({
  person,
  onBack,
  onSelectRelative,
}: PersonProfileScreenProps) {
  const {
    currentUser,
    people,
    relationships,
    notes,
    memories,
    photoAlbums,
    voiceNotes,
    deleteNote,
  } = useFamily();

  const [activeTab, setActiveTab] = useState('Memories');
  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [isAddMemoryOpen, setIsAddMemoryOpen] = useState(false);
  const [isUploadPhotoOpen, setIsUploadPhotoOpen] = useState(false);

  const timeline = useMemo(() => generatePersonTimeline(person), [person]);
  const personNotes = useMemo(() => notes.filter((n) => n.personId === person.id), [notes, person.id]);
  const personVoiceNotes = useMemo(
    () => voiceNotes.filter((v) => v.personId === person.id),
    [voiceNotes, person.id]
  );
  const personMemories = useMemo(
    () => memories.filter((m) => m.taggedPersonIds.includes(person.id)),
    [memories, person.id]
  );

  const parentIds = useMemo(() => getParents(person.id, relationships), [person.id, relationships]);
  const childIds = useMemo(() => getChildren(person.id, relationships), [person.id, relationships]);
  const spouseIds = useMemo(() => getSpouses(person.id, relationships), [person.id, relationships]);
  const siblingIds = useMemo(() => getSiblings(person.id, relationships), [person.id, relationships]);

  const isMe = person.id === currentUser.claimedPersonId;
  const isDeceased = person.livingStatus === 'deceased';

  return (
    <div className="flex flex-col h-full bg-[#FFF3E8]">
      {/* Hero Header */}
      <div
        className="relative flex-shrink-0 pt-3 pb-4 px-5 border-b border-[#FFE2C8]"
        style={{
          background: `linear-gradient(160deg, ${person.color || '#FFF0EB'} 0%, #FFFBF5 100%)`,
        }}
      >
        {onBack && (
          <button
            onClick={onBack}
            className="mb-2 flex items-center gap-1 text-xs font-bold text-muted hover:text-coral active:scale-95 transition-all"
          >
            ← Back to Tree
          </button>
        )}

        <div className="flex items-end gap-4">
          <div className="relative">
            <Avatar
              src={person.avatarUrl}
              name={person.preferredName || person.firstName}
              size="xl"
              ringColor={person.ringColor}
            />
            {isMe && (
              <div
                className="absolute -bottom-1 -right-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-xs"
                style={{ backgroundColor: person.ringColor || '#FF7B54' }}
              >
                YOU
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 pb-1">
            <h1 className="font-display text-2xl text-brown leading-tight truncate">
              {person.preferredName || `${person.firstName} ${person.lastName}`}
            </h1>
            <p className="text-sm font-bold mt-0.5" style={{ color: person.ringColor || '#FF7B54' }}>
              Generation {person.generation} {isDeceased ? '· Memorial' : ''}
            </p>
            <p className="text-xs text-muted mt-0.5">
              Born {person.birthDate || 'Unknown'}, {person.birthYear}
              {isDeceased && person.deathDate ? ` · Passed ${person.deathDate}` : ''}
            </p>
          </div>
        </div>

        <p className="text-xs text-brown-mid leading-relaxed mt-3">{person.bio}</p>

        {/* Quick Action Buttons */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => setIsAddNoteOpen(true)}
            className="flex-1 rounded-2xl py-2.5 text-xs font-bold text-white text-center transition-transform active:scale-95 shadow-xs"
            style={{ backgroundColor: person.ringColor || '#FF7B54' }}
          >
            {isDeceased ? 'Add Tribute' : 'Add Note'}
          </button>
          <button
            onClick={() => setIsAddMemoryOpen(true)}
            className="flex-1 rounded-2xl py-2.5 text-xs font-bold text-center transition-transform active:scale-95 shadow-xs"
            style={{
              backgroundColor: person.color || '#FFF0EB',
              color: person.ringColor || '#FF7B54',
              border: `2px solid ${person.ringColor || '#FF7B54'}30`,
            }}
          >
            Share Story
          </button>
          <button
            onClick={() => setIsUploadPhotoOpen(true)}
            className="flex-1 rounded-2xl py-2.5 text-xs font-bold text-center transition-transform active:scale-95 shadow-xs"
            style={{ backgroundColor: '#E5F4FF', color: '#5AADE0' }}
          >
            Tag Photo
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex-shrink-0 border-b overflow-x-auto"
        style={{ borderColor: '#FFE2C8', backgroundColor: '#FFFBF5' }}
      >
        <div className="flex px-3 min-w-max">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-3.5 py-2.5 text-xs font-bold whitespace-nowrap transition-colors"
              style={{
                color: activeTab === tab ? person.ringColor || '#FF7B54' : '#B08070',
                borderBottom:
                  activeTab === tab
                    ? `3px solid ${person.ringColor || '#FF7B54'}`
                    : '3px solid transparent',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {/* ── Memories Tab ── */}
        {activeTab === 'Memories' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-muted font-bold">
                {personMemories.length} stories shared
              </p>
              <button
                onClick={() => setIsAddMemoryOpen(true)}
                className="text-xs font-bold text-coral bg-coral-light rounded-full px-3 py-1"
              >
                + Add Story
              </button>
            </div>
            {personMemories.length > 0 ? (
              personMemories.map((m) => <MemoryCard key={m.id} memory={m} />)
            ) : (
              <div className="text-center py-8 bg-white/60 rounded-3xl border border-dashed border-[#FFE2C8]">
                <p className="font-bold text-brown text-sm">No shared memories yet</p>
                <p className="text-xs text-muted mb-2">
                  Be the first to share a memory about {person.firstName}.
                </p>
                <button
                  onClick={() => setIsAddMemoryOpen(true)}
                  className="px-3 py-1.5 bg-coral text-white text-xs font-bold rounded-xl shadow-xs"
                >
                  Share First Memory
                </button>
              </div>
            )}
          </div>
        )}

        {/* ── Photos Tab ── */}
        {activeTab === 'Photos' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-muted font-bold">
                Family Photos
              </p>
              <button
                onClick={() => setIsUploadPhotoOpen(true)}
                className="text-xs font-bold text-coral bg-coral-light rounded-full px-3 py-1"
              >
                + Tag in Photo
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {photoAlbums
                .flatMap((album) => [{ url: album.coverUrl, label: album.title }])
                .concat([
                  {
                    url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=200&h=200&fit=crop&auto=format',
                    label: 'Together',
                  },
                  {
                    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=200&h=200&fit=crop&auto=format',
                    label: 'Gathering',
                  },
                  {
                    url: person.avatarUrl,
                    label: 'Portrait',
                  },
                ])
                .map((item, i) => (
                  <div
                    key={i}
                    onClick={() => setIsUploadPhotoOpen(true)}
                    className="relative rounded-2xl overflow-hidden bg-peach-dark cursor-pointer shadow-xs active:scale-95 transition-transform"
                    style={{ aspectRatio: '1' }}
                  >
                    <img src={item.url} alt={item.label} className="w-full h-full object-cover" />
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ── Notes & Tributes Tab ── */}
        {activeTab === 'Notes' && (
          <div>
            <button
              onClick={() => setIsAddNoteOpen(true)}
              className="w-full rounded-2xl py-2.5 mb-4 text-xs font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-xs"
              style={{
                backgroundColor: person.color || '#FFF4DD',
                color: person.ringColor || '#FF7B54',
              }}
            >
              {isDeceased ? 'Add Tribute' : 'Add Note'}
            </button>
            {personNotes.length > 0 ? (
              personNotes.map((note) => (
                <NoteCard key={note.id} note={note} onDelete={deleteNote} />
              ))
            ) : (
              <div className="text-center py-8 text-muted">
                <p className="font-bold">No notes yet</p>
                <p className="text-xs">Leave a personal reminder or family note.</p>
              </div>
            )}
          </div>
        )}

        {/* ── Voice Notes Tab ── */}
        {activeTab === 'Voice Notes' && (
          <div>
            <button
              onClick={() => alert('Voice note recording simulated.')}
              className="w-full rounded-2xl py-2.5 mb-4 text-xs font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-xs"
              style={{ backgroundColor: '#E5F4FF', color: '#5AADE0' }}
            >
              Record Voice Note
            </button>
            {personVoiceNotes.length > 0 ? (
              personVoiceNotes.map((vn) => <VoiceNoteCard key={vn.id} note={vn} />)
            ) : (
              <div className="text-center py-8 text-muted">
                <p className="font-bold">No voice recordings yet</p>
                <p className="text-xs">Record an oral history snippet or family anecdote.</p>
              </div>
            )}
          </div>
        )}

        {/* ── Timeline Tab ── */}
        {activeTab === 'Timeline' && (
          <div>
            <p className="text-xs text-muted font-bold mb-4">
              Life milestones from {person.birthYear} to present
            </p>
            <div className="relative pl-2">
              <div
                className="absolute left-4 top-0 bottom-0 w-0.5 rounded-full"
                style={{ backgroundColor: '#FFE2C8' }}
              />
              {timeline.map((event, i) => (
                <div key={i} className="flex gap-3 mb-4 relative items-start">
                  <div
                    className="w-4 h-4 rounded-full mt-1.5 flex-shrink-0 relative z-10 shadow-xs"
                    style={{
                      backgroundColor: person.ringColor || '#FF7B54',
                    }}
                  />
                  <div
                    className="flex-1 rounded-2xl p-3 shadow-xs border border-[#FFE2C8]/50"
                    style={{ backgroundColor: person.color || '#FFF0EB' }}
                  >
                    <span
                      className="text-[10px] font-bold rounded-full px-2 py-0.5 text-white inline-block mb-1"
                      style={{ backgroundColor: person.ringColor || '#FF7B54' }}
                    >
                      {event.year}
                    </span>
                    <p className="text-xs font-semibold text-brown">{event.event.replace(/👶|🏫|🎓|💼|🕊️|🌟/g, '').trim()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Family Links Tab ── */}
        {activeTab === 'Family Links' && (
          <div className="space-y-4">
            {/* Parents */}
            <div>
              <p className="font-bold text-muted uppercase text-[10px] tracking-wide mb-1.5">
                Parents ({parentIds.length})
              </p>
              <div className="space-y-1.5">
                {parentIds.map((pid) => {
                  const p = people.find((x) => x.id === pid);
                  if (!p) return null;
                  return (
                    <div
                      key={pid}
                      onClick={() => onSelectRelative && onSelectRelative(p)}
                      className="p-2.5 rounded-2xl bg-white border border-[#FFE2C8] flex items-center gap-3 cursor-pointer hover:border-coral transition-colors"
                    >
                      <Avatar src={p.avatarUrl} name={p.firstName} size="sm" ringColor={p.ringColor} />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-brown text-xs">{p.preferredName || `${p.firstName} ${p.lastName}`}</p>
                        <p className="text-[10px] text-muted">{p.gender === 'female' ? 'Mother' : 'Father'}</p>
                      </div>
                      <span className="text-xs text-coral font-bold">View →</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Spouses */}
            <div>
              <p className="font-bold text-muted uppercase text-[10px] tracking-wide mb-1.5">
                Spouse / Partner ({spouseIds.length})
              </p>
              <div className="space-y-1.5">
                {spouseIds.map((sid) => {
                  const p = people.find((x) => x.id === sid);
                  if (!p) return null;
                  return (
                    <div
                      key={sid}
                      onClick={() => onSelectRelative && onSelectRelative(p)}
                      className="p-2.5 rounded-2xl bg-white border border-[#FFE2C8] flex items-center gap-3 cursor-pointer hover:border-coral transition-colors"
                    >
                      <Avatar src={p.avatarUrl} name={p.firstName} size="sm" ringColor={p.ringColor} />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-brown text-xs">{p.preferredName || `${p.firstName} ${p.lastName}`}</p>
                        <p className="text-[10px] text-muted">Spouse</p>
                      </div>
                      <span className="text-xs text-coral font-bold">View →</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Children */}
            <div>
              <p className="font-bold text-muted uppercase text-[10px] tracking-wide mb-1.5">
                Children ({childIds.length})
              </p>
              <div className="space-y-1.5">
                {childIds.map((cid) => {
                  const p = people.find((x) => x.id === cid);
                  if (!p) return null;
                  return (
                    <div
                      key={cid}
                      onClick={() => onSelectRelative && onSelectRelative(p)}
                      className="p-2.5 rounded-2xl bg-white border border-[#FFE2C8] flex items-center gap-3 cursor-pointer hover:border-coral transition-colors"
                    >
                      <Avatar src={p.avatarUrl} name={p.firstName} size="sm" ringColor={p.ringColor} />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-brown text-xs">{p.preferredName || `${p.firstName} ${p.lastName}`}</p>
                        <p className="text-[10px] text-muted">{p.gender === 'female' ? 'Daughter' : 'Son'}</p>
                      </div>
                      <span className="text-xs text-coral font-bold">View →</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Siblings */}
            <div>
              <p className="font-bold text-muted uppercase text-[10px] tracking-wide mb-1.5">
                Siblings ({siblingIds.length})
              </p>
              <div className="space-y-1.5">
                {siblingIds.map((sbid) => {
                  const p = people.find((x) => x.id === sbid);
                  if (!p) return null;
                  return (
                    <div
                      key={sbid}
                      onClick={() => onSelectRelative && onSelectRelative(p)}
                      className="p-2.5 rounded-2xl bg-white border border-[#FFE2C8] flex items-center gap-3 cursor-pointer hover:border-coral transition-colors"
                    >
                      <Avatar src={p.avatarUrl} name={p.firstName} size="sm" ringColor={p.ringColor} />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-brown text-xs">{p.preferredName || `${p.firstName} ${p.lastName}`}</p>
                        <p className="text-[10px] text-muted">{p.gender === 'female' ? 'Sister' : 'Brother'}</p>
                      </div>
                      <span className="text-xs text-coral font-bold">View →</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <AddNoteModal
        isOpen={isAddNoteOpen}
        onClose={() => setIsAddNoteOpen(false)}
        targetPersonId={person.id}
        targetPersonName={person.preferredName || person.firstName}
        isDeceased={isDeceased}
      />
      <AddMemoryModal
        isOpen={isAddMemoryOpen}
        onClose={() => setIsAddMemoryOpen(false)}
        defaultTaggedPersonId={person.id}
      />
      <UploadPhotoModal
        isOpen={isUploadPhotoOpen}
        onClose={() => setIsUploadPhotoOpen(false)}
      />
    </div>
  );
}
