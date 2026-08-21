import React, { useState, useMemo } from 'react';
import { useFamily } from '../store/FamilyContext';
import type { Person } from '../types';
import { NotificationBell, PersonNode, BottomSheet, IconHeart } from '../components';
import { calculateTreeLayout, getRelativeDescription, getParents } from '../utils/graphEngine';
import { AddMemberModal } from '../components/modals/AddMemberModal';
import { AddRelationshipModal } from '../components/modals/AddRelationshipModal';
import { AddNoteModal } from '../components/modals/AddNoteModal';
import { InviteJoinSimulatorModal } from '../components/modals/InviteJoinSimulatorModal';

interface FamilyTreeScreenProps {
  onViewProfile: (p: Person) => void;
  onOpenNotifications?: () => void;
}

export default function FamilyTreeScreen({ onViewProfile, onOpenNotifications }: FamilyTreeScreenProps) {
  const { people, relationships, currentUser, unreadNotificationCount } = useFamily();

  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [generationFilter, setGenerationFilter] = useState<number | 'all'>('all');

  // Modals
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [isAddRelationshipOpen, setIsAddRelationshipOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteSenderId, setInviteSenderId] = useState<string | undefined>(undefined);
  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [noteTargetPerson, setNoteTargetPerson] = useState<Person | null>(null);
  const [connectDefaultId, setConnectDefaultId] = useState<string | undefined>(undefined);

  // Filter people
  const filteredPeople = useMemo(() => {
    return people.filter((p) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        p.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.preferredName && p.preferredName.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesGen = generationFilter === 'all' || p.generation === generationFilter;
      return matchesSearch && matchesGen;
    });
  }, [people, searchQuery, generationFilter]);

  // Compute adaptive tree layout
  const layout = useMemo(() => {
    return calculateTreeLayout(people, relationships, 440);
  }, [people, relationships]);

  // Draw relationship SVG paths dynamically
  const svgConnectorPaths = useMemo(() => {
    const paths: React.JSX.Element[] = [];

    // 1. Spousal / Union lines
    const processedCouples = new Set<string>();

    relationships
      .filter((r) => r.category === 'union' && ['spouse', 'partner'].includes(r.relType))
      .forEach((r) => {
        const pairKey = [r.fromPersonId, r.toPersonId].sort().join('-');
        if (processedCouples.has(pairKey)) return;
        processedCouples.add(pairKey);

        const posA = layout.positions[r.fromPersonId];
        const posB = layout.positions[r.toPersonId];

        if (posA && posB) {
          const midX = (posA.x + posB.x) / 2;
          const midY = (posA.y + posB.y) / 2;

          paths.push(
            <g key={`union-${pairKey}`}>
              <path
                d={`M ${posA.x} ${posA.y} L ${posB.x} ${posB.y}`}
                stroke="#F47BAA"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx={midX} cy={midY} r="3.5" fill="#F47BAA" />
            </g>
          );
        }
      });

    // 2. Lineage (Parent -> Child) branches
    people.forEach((child) => {
      const childPos = layout.positions[child.id];
      if (!childPos) return;

      const parentIds = getParents(child.id, relationships);

      if (parentIds.length === 2) {
        const parentAPos = layout.positions[parentIds[0]];
        const parentBPos = layout.positions[parentIds[1]];

        if (parentAPos && parentBPos) {
          const unionMidX = (parentAPos.x + parentBPos.x) / 2;
          const unionMidY = (parentAPos.y + parentBPos.y) / 2;
          const trunkY = unionMidY + (childPos.y - unionMidY) * 0.5;

          paths.push(
            <g key={`lineage-two-${child.id}`}>
              <path
                d={`M ${unionMidX} ${unionMidY} L ${unionMidX} ${trunkY}`}
                stroke="#FFB59D"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d={`M ${unionMidX} ${trunkY} L ${childPos.x} ${trunkY} L ${childPos.x} ${childPos.y - 36}`}
                stroke="#FFB59D"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
          return;
        }
      }

      if (parentIds.length === 1) {
        const parentPos = layout.positions[parentIds[0]];
        if (parentPos) {
          const midY = (parentPos.y + childPos.y) / 2;
          paths.push(
            <path
              key={`lineage-single-${child.id}-${parentIds[0]}`}
              d={`M ${parentPos.x} ${parentPos.y + 36} L ${parentPos.x} ${midY} L ${childPos.x} ${midY} L ${childPos.x} ${childPos.y - 36}`}
              stroke="#FFB59D"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        }
      }
    });

    // 3. Direct sibling fallback connector if no parents created yet
    relationships
      .filter((r) => r.relType === 'sibling')
      .forEach((r) => {
        const posA = layout.positions[r.fromPersonId];
        const posB = layout.positions[r.toPersonId];
        if (posA && posB) {
          paths.push(
            <path
              key={`sib-${r.id}`}
              d={`M ${posA.x} ${posA.y - 36} L ${posA.x} ${posA.y - 50} L ${posB.x} ${posB.y - 50} L ${posB.x} ${posB.y - 36}`}
              stroke="#95D5B2"
              strokeWidth="2"
              strokeDasharray="4 3"
              fill="none"
              strokeLinecap="round"
            />
          );
        }
      });

    return paths;
  }, [people, relationships, layout]);

  const isSoloFreshTree = people.length === 1 && people[0].firstName === 'Ryan';

  return (
    <div className="flex flex-col h-full bg-[#FFF3E8]">
      {/* Header */}
      <div className="px-5 pt-3 pb-2 flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="font-display text-2xl text-brown leading-none">Family Tree</h1>
          <p className="text-xs text-muted font-semibold mt-0.5">
            {people.length} {people.length === 1 ? 'member' : 'members'} ·{' '}
            {relationships.length} {relationships.length === 1 ? 'connection' : 'connections'}
          </p>
        </div>
        <NotificationBell
          count={unreadNotificationCount}
          onClick={onOpenNotifications}
        />
      </div>

      {/* Fresh Start Guided Invite Banner (If Ryan is alone) */}
      {isSoloFreshTree && (
        <div className="mx-4 mb-2 p-3.5 bg-white/90 rounded-3xl border border-[#FFE2C8] shadow-xs">
          <p className="font-display text-sm text-brown mb-1">Founder Profile: Ryan</p>
          <p className="text-[11px] text-brown-mid leading-relaxed mb-2.5">
            Share your invite link with your Brother, Mom, or Dad. When they join, they'll answer how you're related to assemble the tree.
          </p>
          <button
            onClick={() => {
              setInviteSenderId('person-ryan');
              setIsInviteModalOpen(true);
            }}
            className="w-full py-2 bg-coral text-white font-bold rounded-2xl text-xs shadow-xs active:scale-95 transition-transform flex items-center justify-center gap-1.5"
          >
            Simulate Relative Invite Flow
          </button>
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="px-5 mb-2 flex-shrink-0 flex gap-2">
        <div
          className="flex-1 flex items-center gap-2 rounded-2xl px-3.5 py-2"
          style={{ backgroundColor: '#FFFBF5', boxShadow: '0 2px 10px rgba(61,35,20,0.08)' }}
        >
          <span className="text-xs text-muted font-bold">Search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Family members..."
            className="w-full text-xs text-brown bg-transparent outline-none placeholder-muted font-semibold"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-muted text-xs font-bold">
              ✕
            </button>
          )}
        </div>

        <select
          value={generationFilter}
          onChange={(e) =>
            setGenerationFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
          }
          className="rounded-2xl px-3 py-2 text-xs font-bold text-brown bg-[#FFFBF5] border border-[#FFE2C8]/50 outline-none shadow-xs"
        >
          <option value="all">All Gens</option>
          <option value={1}>Gen 1</option>
          <option value={2}>Gen 2</option>
          <option value={3}>Gen 3</option>
        </select>
      </div>

      {/* Legend & Quick Actions */}
      <div className="px-5 mb-2 flex items-center justify-between flex-shrink-0 text-[10px] text-muted font-semibold">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#F47BAA]" /> Married
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-brown/80" /> Memorial
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => {
              setInviteSenderId(currentUser.claimedPersonId || people[0]?.id);
              setIsInviteModalOpen(true);
            }}
            className="text-coral font-bold bg-coral-light px-2.5 py-0.5 rounded-full active:scale-95 transition-transform"
          >
            Invite Link
          </button>
          <button
            onClick={() => setIsAddRelationshipOpen(true)}
            className="text-mint font-bold bg-mint-light px-2 py-0.5 rounded-full active:scale-95 transition-transform"
          >
            + Connect
          </button>
        </div>
      </div>

      {/* Tree Canvas */}
      <div className="flex-1 overflow-auto bg-[#FFFBF5]/40 rounded-3xl mx-3 p-2 border border-[#FFE2C8] shadow-inner relative">
        <div
          style={{
            width: Math.max(380, layout.width),
            height: Math.max(480, layout.height),
            position: 'relative',
          }}
        >
          {/* SVG Connection Layer */}
          <svg
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            {svgConnectorPaths}
          </svg>

          {/* People Nodes */}
          {filteredPeople.map((person) => {
            const pos = layout.positions[person.id];
            if (!pos) return null;

            const isMe = person.id === currentUser.claimedPersonId;
            const relationshipLabel = getRelativeDescription(
              person,
              currentUser.claimedPersonId,
              relationships,
              people
            );

            return (
              <div
                key={person.id}
                style={{
                  position: 'absolute',
                  left: pos.x,
                  top: pos.y,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 10,
                }}
              >
                <PersonNode
                  member={person}
                  isMe={isMe}
                  relationshipLabel={relationshipLabel}
                  onClick={(m) => setSelectedPerson(m)}
                />
              </div>
            );
          })}

          {/* Generation Badges */}
          {Object.entries(layout.generationY).map(([gen, y]) => (
            <div
              key={`gen-badge-${gen}`}
              style={{ position: 'absolute', left: 4, top: y - 28, zIndex: 5 }}
              className="text-[9px] font-bold text-muted bg-[#FFE2C8] rounded-full px-2 py-0.5 select-none shadow-xs"
            >
              Gen {gen}
            </div>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-5 py-3 flex-shrink-0 flex gap-2">
        <button
          onClick={() => setIsAddMemberOpen(true)}
          className="flex-1 rounded-2xl py-3 font-display text-sm text-white text-center transition-transform active:scale-98 shadow-md"
          style={{
            background: 'linear-gradient(135deg, #FF7B54, #FFAA33)',
          }}
        >
          + Add Relative Manually
        </button>
        <button
          onClick={() => {
            setInviteSenderId(currentUser.claimedPersonId || people[0]?.id);
            setIsInviteModalOpen(true);
          }}
          className="px-4 rounded-2xl py-3 font-display text-sm text-coral bg-coral-light border border-coral/30 text-center transition-transform active:scale-98 shadow-xs"
          title="Send Invite Link & Questionnaire"
        >
          Invite
        </button>
      </div>

      {/* Quick Person Bottom Sheet */}
      <BottomSheet
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
        onViewProfile={(p) => {
          setSelectedPerson(null);
          onViewProfile(p);
        }}
        onAddNote={(p) => {
          setSelectedPerson(null);
          setNoteTargetPerson(p);
          setIsAddNoteOpen(true);
        }}
        onConnectRelationship={(p) => {
          setSelectedPerson(null);
          setConnectDefaultId(p.id);
          setIsAddRelationshipOpen(true);
        }}
      />

      {/* Modals */}
      <AddMemberModal
        isOpen={isAddMemberOpen}
        onClose={() => setIsAddMemberOpen(false)}
      />

      <AddRelationshipModal
        isOpen={isAddRelationshipOpen}
        onClose={() => {
          setIsAddRelationshipOpen(false);
          setConnectDefaultId(undefined);
        }}
        defaultSourcePersonId={connectDefaultId}
      />

      <InviteJoinSimulatorModal
        isOpen={isInviteModalOpen}
        onClose={() => {
          setIsInviteModalOpen(false);
          setInviteSenderId(undefined);
        }}
        defaultSenderId={inviteSenderId}
      />

      {noteTargetPerson && (
        <AddNoteModal
          isOpen={isAddNoteOpen}
          onClose={() => {
            setIsAddNoteOpen(false);
            setNoteTargetPerson(null);
          }}
          targetPersonId={noteTargetPerson.id}
          targetPersonName={noteTargetPerson.preferredName || noteTargetPerson.firstName}
          isDeceased={noteTargetPerson.livingStatus === 'deceased'}
        />
      )}
    </div>
  );
}
