import { useState, useMemo } from 'react';
import { useFamily } from '../store/FamilyContext';
import type { Person } from '../types';
import { SectionHeader, BirthdayCard, EventCard, MemoryCard } from '../components';
import { calculateUpcomingBirthdays } from '../utils/birthdayEngine';
import { AddEventModal } from '../components/modals/AddEventModal';
import { AddMemoryModal } from '../components/modals/AddMemoryModal';
import { UploadPhotoModal } from '../components/modals/UploadPhotoModal';

interface DashboardScreenProps {
  onViewProfile: (p: Person) => void;
}

export default function DashboardScreen({ onViewProfile }: DashboardScreenProps) {
  const {
    currentSpace,
    currentUser,
    people,
    events,
    memories,
    photoAlbums,
    toggleEventRSVP,
    toggleEventTask,
  } = useFamily();

  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [isAddMemoryOpen, setIsAddMemoryOpen] = useState(false);
  const [isUploadPhotoOpen, setIsUploadPhotoOpen] = useState(false);

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const dynamicBirthdays = useMemo(() => {
    return calculateUpcomingBirthdays(people);
  }, [people]);

  const nextBirthday = dynamicBirthdays[0];

  return (
    <div className="flex flex-col h-full overflow-y-auto bg-[#FFF3E8]">
      {/* Header */}
      <div
        className="px-5 pt-4 pb-5 flex-shrink-0 border-b border-[#FFE2C8]"
        style={{
          background: 'linear-gradient(160deg, #FFF3E8 0%, #FFE8D0 100%)',
        }}
      >
        <p className="text-xs font-bold text-muted mb-0.5">{dateStr}</p>
        <h1 className="font-display text-2xl text-brown leading-tight">
          {currentSpace.name.replace(/🌳|🌸/g, '').trim()}
        </h1>
        <p className="text-xs text-muted font-semibold mt-0.5">
          {people.length} family members · {events.length} events · {memories.length} memories
        </p>

        {/* Greeting Banner */}
        <div
          className="mt-3 rounded-2xl p-3 bg-white/90 border border-[#FFE2C8] shadow-xs"
        >
          <p className="font-bold text-brown text-xs">
            Welcome, {currentUser.fullName.split(' ')[0]}
          </p>
          {nextBirthday ? (
            <p className="text-[11px] text-muted truncate mt-0.5">
              {nextBirthday.name}'s birthday is coming up in {nextBirthday.daysLeft} days.
            </p>
          ) : (
            <p className="text-[11px] text-muted truncate mt-0.5">
              Preserving our family history together.
            </p>
          )}
        </div>
      </div>

      <div className="px-5 pb-6">
        {/* ── Upcoming Birthdays ───────────────────────────────────────────── */}
        <div className="mt-4 mb-5">
          <SectionHeader
            title="Upcoming Birthdays"
            action="+ Add Date"
            onAction={() => setIsAddEventOpen(true)}
          />
          <div className="flex gap-3 overflow-x-auto -mx-5 px-5 pb-1">
            {dynamicBirthdays.length > 0 ? (
              dynamicBirthdays.map((b) => {
                const matchedPerson = people.find((p) => p.id === b.memberId);
                return (
                  <BirthdayCard
                    key={b.memberId}
                    birthday={b}
                    onView={() => matchedPerson && onViewProfile(matchedPerson)}
                  />
                );
              })
            ) : (
              <div className="w-full text-center py-4 text-xs text-muted font-semibold bg-white/60 rounded-2xl border border-dashed border-[#FFE2C8]">
                No upcoming birthdays recorded.
              </div>
            )}
          </div>
        </div>

        {/* ── Events ──────────────────────────────────────────────────────── */}
        <div className="mb-5">
          <SectionHeader
            title="Family Gatherings"
            action="+ Plan Event"
            onAction={() => setIsAddEventOpen(true)}
          />
          {events.length > 0 ? (
            events.map((e) => (
              <EventCard
                key={e.id}
                event={e}
                onToggleRSVP={toggleEventRSVP}
                onToggleTask={toggleEventTask}
              />
            ))
          ) : (
            <div className="text-center py-6 bg-white/60 rounded-3xl border border-dashed border-[#FFE2C8]">
              <p className="font-bold text-brown text-sm">No upcoming gatherings</p>
              <p className="text-xs text-muted mb-2">Schedule a dinner, reunion, or holiday get-together.</p>
              <button
                onClick={() => setIsAddEventOpen(true)}
                className="px-3.5 py-1.5 bg-coral text-white text-xs font-bold rounded-xl shadow-xs"
              >
                + Plan Gathering
              </button>
            </div>
          )}
        </div>

        {/* ── Photo Archive ────────────────────────────────────────────────── */}
        <div className="mb-5">
          <SectionHeader
            title="Photo Archive"
            action="+ Add Photo"
            onAction={() => setIsUploadPhotoOpen(true)}
          />
          <div className="grid grid-cols-2 gap-3">
            {photoAlbums.map((album) => (
              <div
                key={album.id}
                onClick={() => setIsUploadPhotoOpen(true)}
                className="relative rounded-3xl overflow-hidden cursor-pointer group shadow-xs active:scale-98 transition-transform"
                style={{ aspectRatio: '1' }}
              >
                <img
                  src={album.coverUrl}
                  alt={album.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(61,35,20,0.75) 0%, transparent 50%)',
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-xs font-bold leading-tight truncate">{album.title}</p>
                  <p className="text-white/80 text-[10px]">{album.count} photos</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── On This Day ──────────────────────────────────────────────────── */}
        <div className="mb-5">
          <SectionHeader title="On This Day" />
          <div
            className="rounded-3xl p-4 mb-3 border border-lavender-soft/40"
            style={{
              background: 'linear-gradient(135deg, #F0ECFF, #E5F4FF)',
              boxShadow: '0 2px 14px rgba(155,127,232,0.10)',
            }}
          >
            <div className="mb-2.5">
              <p className="font-display text-base text-brown">Historical Highlight</p>
              <p className="text-[11px] text-muted">A look back at our family history</p>
            </div>
            {memories[0] && <MemoryCard memory={memories[0]} />}
            <div className="mt-2">
              <button
                onClick={() => setIsAddMemoryOpen(true)}
                className="w-full rounded-2xl py-2 text-xs font-bold text-sky bg-white border border-sky-soft/40 transition-transform active:scale-95 shadow-xs"
              >
                + Add New Memory
              </button>
            </div>
          </div>
        </div>

        {/* ── Shared Memories ──────────────────────────────────────────────── */}
        <div>
          <SectionHeader
            title="Recent Memories"
            action="+ Share Story"
            onAction={() => setIsAddMemoryOpen(true)}
          />
          {memories.map((m) => (
            <MemoryCard key={m.id} memory={m} />
          ))}
        </div>
      </div>

      {/* Modals */}
      <AddEventModal isOpen={isAddEventOpen} onClose={() => setIsAddEventOpen(false)} />
      <AddMemoryModal isOpen={isAddMemoryOpen} onClose={() => setIsAddMemoryOpen(false)} />
      <UploadPhotoModal isOpen={isUploadPhotoOpen} onClose={() => setIsUploadPhotoOpen(false)} />
    </div>
  );
}
