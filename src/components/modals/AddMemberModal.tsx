import React, { useState } from 'react';
import { useFamily } from '../../store/FamilyContext';
import type { GenderType, LivingStatus, RelationshipCategory, RelationshipType } from '../../types';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultParentId?: string;
}

const SAMPLE_AVATARS = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=120&h=120&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=120&h=120&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&auto=format',
];

export const AddMemberModal: React.FC<AddMemberModalProps> = ({ isOpen, onClose, defaultParentId }) => {
  const { people, addPerson } = useFamily();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('Walker');
  const [preferredName, setPreferredName] = useState('');
  const [gender, setGender] = useState<GenderType>('female');
  const [birthYear, setBirthYear] = useState('2005');
  const [birthDate, setBirthDate] = useState('April 10');
  const [birthPlace, setBirthPlace] = useState('');
  const [livingStatus, setLivingStatus] = useState<LivingStatus>('living');
  const [deathDate, setDeathDate] = useState('');
  const [bio, setBio] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(SAMPLE_AVATARS[5]);
  const [generation, setGeneration] = useState(3);

  const [linkPersonId, setLinkPersonId] = useState(defaultParentId || '');
  const [linkRelationType, setLinkRelationType] = useState<'child_of' | 'parent_of' | 'spouse_of'>('child_of');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim()) {
      setErrorMessage('Please enter a first name.');
      return;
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

    const initialRels: {
      targetPersonId: string;
      relType: RelationshipType;
      category: RelationshipCategory;
    }[] = [];

    if (linkPersonId) {
      if (linkRelationType === 'child_of') {
        initialRels.push({
          targetPersonId: linkPersonId,
          relType: 'biological_parent',
          category: 'lineage',
        });
      } else if (linkRelationType === 'parent_of') {
        initialRels.push({
          targetPersonId: linkPersonId,
          relType: 'biological_parent',
          category: 'lineage',
        });
      } else if (linkRelationType === 'spouse_of') {
        initialRels.push({
          targetPersonId: linkPersonId,
          relType: 'spouse',
          category: 'union',
        });
      }
    }

    const result = addPerson(
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        preferredName: preferredName.trim() || undefined,
        gender,
        birthYear: birthYear.trim() || '1990',
        birthDate: birthDate.trim() || undefined,
        birthPlace: birthPlace.trim() || undefined,
        livingStatus,
        deathDate: livingStatus === 'deceased' ? deathDate.trim() || undefined : undefined,
        bio: bio.trim() || 'A beloved member of our family tree.',
        avatarUrl: selectedAvatar,
        color: bgColors[gender] || '#FFF0EB',
        ringColor: ringColors[gender] || '#FF7B54',
        badges: livingStatus === 'deceased' ? ['memorial'] : [],
        generation,
      },
      initialRels
    );

    if (!result.success) {
      setErrorMessage(result.error || 'Failed to add member.');
      return;
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="w-full max-w-[370px] max-h-[85vh] bg-[#FFFBF5] rounded-[32px] overflow-hidden flex flex-col shadow-2xl"
        style={{ boxShadow: '0 20px 60px rgba(61,35,20,0.3)' }}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#FFE2C8] flex items-center justify-between border-b border-[#FFD0B0]">
          <h2 className="font-display text-lg text-brown">Add Family Member</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-brown text-sm font-bold active:scale-90"
          >
            ✕
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4 text-xs">
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-2xl font-bold">
              {errorMessage}
            </div>
          )}

          {/* Avatar Selector */}
          <div>
            <label className="font-bold text-brown block mb-1.5">Choose Photo Avatar</label>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {SAMPLE_AVATARS.map((url, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setSelectedAvatar(url)}
                  className={`w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 transition-all ${
                    selectedAvatar === url ? 'border-coral scale-105 shadow-md' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={url} alt="Avatar" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Names */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-brown block mb-1">First Name *</label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g. David"
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral"
              />
            </div>
            <div>
              <label className="font-bold text-brown block mb-1">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="e.g. Walker"
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral"
              />
            </div>
          </div>

          {/* Preferred Name & Gender */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-brown block mb-1">Preferred / Nickname</label>
              <input
                type="text"
                value={preferredName}
                onChange={(e) => setPreferredName(e.target.value)}
                placeholder="e.g. Uncle Dave"
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral"
              />
            </div>
            <div>
              <label className="font-bold text-brown block mb-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as GenderType)}
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
                <option value="unknown">Prefer not to say</option>
              </select>
            </div>
          </div>

          {/* Birth Info */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-brown block mb-1">Birth Year</label>
              <input
                type="text"
                value={birthYear}
                onChange={(e) => setBirthYear(e.target.value)}
                placeholder="e.g. 1992"
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral"
              />
            </div>
            <div>
              <label className="font-bold text-brown block mb-1">Birthday</label>
              <input
                type="text"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                placeholder="e.g. March 15"
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral"
              />
            </div>
          </div>

          {/* Generation & Status */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-brown block mb-1">Tree Generation</label>
              <select
                value={generation}
                onChange={(e) => setGeneration(Number(e.target.value))}
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral"
              >
                <option value={1}>Gen 1 (Grandparents)</option>
                <option value={2}>Gen 2 (Parents / Aunts / Uncles)</option>
                <option value={3}>Gen 3 (Children / Cousins)</option>
                <option value={4}>Gen 4 (Great-grandchildren)</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-brown block mb-1">Living Status</label>
              <select
                value={livingStatus}
                onChange={(e) => setLivingStatus(e.target.value as LivingStatus)}
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral"
              >
                <option value="living">Living</option>
                <option value="deceased">Deceased (Memorial)</option>
              </select>
            </div>
          </div>

          {livingStatus === 'deceased' && (
            <div>
              <label className="font-bold text-brown block mb-1">Date of Passing</label>
              <input
                type="text"
                value={deathDate}
                onChange={(e) => setDeathDate(e.target.value)}
                placeholder="e.g. October 12, 2022"
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold"
              />
            </div>
          )}

          {/* Connect in Tree */}
          <div className="p-3 bg-[#FFF3E8] rounded-2xl border border-[#FFE2C8]">
            <label className="font-bold text-brown block mb-1.5">Connect in Family Tree</label>
            <div className="space-y-2">
              <select
                value={linkRelationType}
                onChange={(e) => setLinkRelationType(e.target.value as any)}
                className="w-full rounded-xl p-2 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none"
              >
                <option value="child_of">Child of ...</option>
                <option value="spouse_of">Spouse / Partner of ...</option>
                <option value="parent_of">Parent of ...</option>
              </select>
              <select
                value={linkPersonId}
                onChange={(e) => setLinkPersonId(e.target.value)}
                className="w-full rounded-xl p-2 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none"
              >
                <option value="">-- Standalone Node --</option>
                {people.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.preferredName || `${p.firstName} ${p.lastName}`} (Gen {p.generation})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Short Bio */}
          <div>
            <label className="font-bold text-brown block mb-1">Bio / Notes</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Brief details about this person..."
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral resize-none"
            />
          </div>

          {/* Actions */}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl font-bold text-muted bg-[#FFF0EB] active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-2xl font-bold text-white shadow-md active:scale-95"
              style={{ background: 'linear-gradient(135deg, #FF7B54, #FFAA33)' }}
            >
              Save to Tree
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
