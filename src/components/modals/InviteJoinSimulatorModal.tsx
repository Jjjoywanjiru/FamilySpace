import React, { useState } from 'react';
import { useFamily, RelativeQuestionAnswer } from '../../store/FamilyContext';
import type { GenderType } from '../../types';

interface InviteJoinSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSenderId?: string;
}

const PRESET_INVITEES = [
  {
    name: 'Sarah Walker',
    preferredName: 'Mom Sarah',
    gender: 'female' as GenderType,
    birthYear: '1970',
    birthDate: 'November 30',
    bio: 'Watercolor artist and loving mother.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&auto=format',
    relationToRyan: 'mother' as RelativeQuestionAnswer,
    relationLabel: 'Mother',
    recommendedFor: 'Ryan',
  },
  {
    name: 'Ethan Walker',
    preferredName: 'Ethan',
    gender: 'male' as GenderType,
    birthYear: '1998',
    birthDate: 'December 12',
    bio: 'Music producer and gaming enthusiast.',
    avatarUrl: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=120&h=120&fit=crop&auto=format',
    relationToRyan: 'brother' as RelativeQuestionAnswer,
    relationLabel: 'Brother',
    recommendedFor: 'Ryan',
  },
  {
    name: 'Michael Walker',
    preferredName: 'Dad Michael',
    gender: 'male' as GenderType,
    birthYear: '1968',
    birthDate: 'September 8',
    bio: 'Civil engineer with terrible dad jokes.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&auto=format',
    relationToRyan: 'husband' as RelativeQuestionAnswer,
    relationLabel: 'Husband (of Sarah)',
    recommendedFor: 'Sarah',
  },
  {
    name: 'Rose Henderson',
    preferredName: 'Grandma Rose',
    gender: 'female' as GenderType,
    birthYear: '1943',
    birthDate: 'June 22',
    bio: 'Famous for warm hugs and apple pie.',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&auto=format',
    relationToRyan: 'grandmother' as RelativeQuestionAnswer,
    relationLabel: 'Grandmother',
    recommendedFor: 'Ryan',
  },
];

export const InviteJoinSimulatorModal: React.FC<InviteJoinSimulatorModalProps> = ({
  isOpen,
  onClose,
  defaultSenderId,
}) => {
  const { people, joinViaRelationshipQuestionnaire } = useFamily();

  const [step, setStep] = useState<1 | 2>(1);
  const [senderId, setSenderId] = useState(defaultSenderId || people[0]?.id || '');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('Walker');
  const [gender, setGender] = useState<GenderType>('female');
  const [birthYear, setBirthYear] = useState('1970');
  const [birthDate, setBirthDate] = useState('November 30');
  const [avatarUrl, setAvatarUrl] = useState(
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&auto=format'
  );
  const [selectedRelation, setSelectedRelation] = useState<RelativeQuestionAnswer>('mother');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const senderPerson = people.find((p) => p.id === senderId) || people[0];

  const handleSelectPreset = (preset: typeof PRESET_INVITEES[0]) => {
    const parts = preset.name.split(' ');
    setFirstName(parts[0]);
    setLastName(parts[1] || 'Walker');
    setGender(preset.gender);
    setBirthYear(preset.birthYear);
    setBirthDate(preset.birthDate);
    setAvatarUrl(preset.avatarUrl);
    setSelectedRelation(preset.relationToRyan);

    if (preset.recommendedFor === 'Sarah') {
      const sarah = people.find((p) => p.firstName.toLowerCase().includes('sarah'));
      if (sarah) setSenderId(sarah.id);
    }
  };

  const handleCompleteJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim()) return;

    const result = joinViaRelationshipQuestionnaire(
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        gender,
        birthYear: birthYear.trim() || '1995',
        birthDate: birthDate.trim() || 'Jan 1',
        avatarUrl,
      },
      senderPerson.id,
      selectedRelation
    );

    if (result.success) {
      setSuccessMessage(result.message);
      setTimeout(() => {
        setSuccessMessage(null);
        setStep(1);
        setFirstName('');
        onClose();
      }, 1600);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="w-full max-w-[370px] max-h-[85vh] bg-[#FFFBF5] rounded-[32px] overflow-hidden flex flex-col shadow-2xl"
        style={{ boxShadow: '0 20px 60px rgba(61,35,20,0.3)' }}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#FFE2C8] flex items-center justify-between border-b border-[#FFD0B0]">
          <div>
            <h2 className="font-display text-lg text-brown leading-tight">Join Family Tree</h2>
            <p className="text-[10px] text-muted font-bold">Invite Link Onboarding Flow</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-brown text-sm font-bold active:scale-90"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs">
          {successMessage ? (
            <div className="text-center py-8 space-y-3">
              <p className="font-display text-xl text-brown">Welcome to the Family</p>
              <p className="text-xs text-muted leading-relaxed font-semibold">{successMessage}</p>
              <div className="p-3 bg-mint-light text-mint rounded-2xl font-bold text-xs">
                Tree is connecting and updating...
              </div>
            </div>
          ) : (
            <>
              {step === 1 && (
                <div className="space-y-3">
                  {/* Sender Invitation Context */}
                  <div className="p-3 bg-[#FFF3E8] border border-[#FFE2C8] rounded-2xl flex items-center gap-3">
                    <img
                      src={senderPerson?.avatarUrl}
                      alt={senderPerson?.firstName}
                      className="w-10 h-10 rounded-full object-cover border-2 border-coral shadow-xs"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-muted font-bold uppercase">Invited By</p>
                      <p className="font-bold text-brown text-sm truncate">
                        {senderPerson?.preferredName || senderPerson?.firstName}
                      </p>
                    </div>
                    {people.length > 1 && (
                      <select
                        value={senderId}
                        onChange={(e) => setSenderId(e.target.value)}
                        className="text-[11px] font-bold text-coral bg-white rounded-xl px-2 py-1 border border-[#FFE2C8] outline-none"
                      >
                        {people.map((p) => (
                          <option key={p.id} value={p.id}>
                            Sender: {p.firstName}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Preset Buttons */}
                  <div>
                    <label className="font-bold text-brown block mb-1.5">
                      Quick Test Relative Presets:
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {PRESET_INVITEES.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectPreset(preset)}
                          className={`p-2 rounded-2xl border text-left flex items-center gap-2 transition-all ${
                            firstName === preset.name.split(' ')[0]
                              ? 'bg-[#FFF0EB] border-coral shadow-xs scale-102'
                              : 'bg-white border-[#FFE2C8] hover:border-coral-soft'
                          }`}
                        >
                          <img
                            src={preset.avatarUrl}
                            alt={preset.name}
                            className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-brown text-[11px] truncate">
                              {preset.preferredName}
                            </p>
                            <p className="text-[9px] text-coral font-bold truncate">
                              {preset.relationLabel}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Manual Inputs */}
                  <div className="pt-2 border-t border-[#FFE2C8] space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-bold text-brown block mb-1">Your First Name *</label>
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="e.g. Ethan"
                          className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-brown block mb-1">Your Gender</label>
                        <select
                          value={gender}
                          onChange={(e) => setGender(e.target.value as GenderType)}
                          className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
                        >
                          <option value="female">Female</option>
                          <option value="male">Male</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-bold text-brown block mb-1">Birth Year</label>
                        <input
                          type="text"
                          value={birthYear}
                          onChange={(e) => setBirthYear(e.target.value)}
                          placeholder="e.g. 1998"
                          className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-brown block mb-1">Birthday</label>
                        <input
                          type="text"
                          value={birthDate}
                          onChange={(e) => setBirthDate(e.target.value)}
                          placeholder="e.g. Dec 12"
                          className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!firstName.trim()}
                    onClick={() => setStep(2)}
                    className="w-full py-3 mt-2 rounded-2xl font-bold text-white shadow-md active:scale-95 transition-all disabled:opacity-50"
                    style={{ background: 'linear-gradient(135deg, #FF7B54, #FFAA33)' }}
                  >
                    Next: Choose Relationship →
                  </button>
                </div>
              )}

              {/* Step 2: The Relationship Questionnaire */}
              {step === 2 && (
                <form onSubmit={handleCompleteJoin} className="space-y-4">
                  <div className="text-center pb-2">
                    <h3 className="font-display text-lg text-brown">
                      How are you related to {senderPerson.firstName}?
                    </h3>
                    <p className="text-muted text-[11px]">
                      Select your connection to assemble the tree accurately.
                    </p>
                  </div>

                  <div className="space-y-2 max-h-60 overflow-y-auto p-1">
                    {[
                      {
                        id: 'mother' as RelativeQuestionAnswer,
                        label: `${senderPerson.firstName} is my Child (I am his/her Mother)`,
                        genHint: 'Parent generation',
                      },
                      {
                        id: 'father' as RelativeQuestionAnswer,
                        label: `${senderPerson.firstName} is my Child (I am his/her Father)`,
                        genHint: 'Parent generation',
                      },
                      {
                        id: 'brother' as RelativeQuestionAnswer,
                        label: `I am ${senderPerson.firstName}’s Brother`,
                        genHint: 'Same generation',
                      },
                      {
                        id: 'sister' as RelativeQuestionAnswer,
                        label: `I am ${senderPerson.firstName}’s Sister`,
                        genHint: 'Same generation',
                      },
                      {
                        id: 'wife' as RelativeQuestionAnswer,
                        label: `I am ${senderPerson.firstName}’s Wife`,
                        genHint: 'Spouse / Partner',
                      },
                      {
                        id: 'husband' as RelativeQuestionAnswer,
                        label: `I am ${senderPerson.firstName}’s Husband`,
                        genHint: 'Spouse / Partner',
                      },
                      {
                        id: 'son' as RelativeQuestionAnswer,
                        label: `I am ${senderPerson.firstName}’s Son`,
                        genHint: 'Child generation',
                      },
                      {
                        id: 'daughter' as RelativeQuestionAnswer,
                        label: `I am ${senderPerson.firstName}’s Daughter`,
                        genHint: 'Child generation',
                      },
                      {
                        id: 'grandmother' as RelativeQuestionAnswer,
                        label: `I am ${senderPerson.firstName}’s Grandmother`,
                        genHint: 'Grandparent generation',
                      },
                      {
                        id: 'grandfather' as RelativeQuestionAnswer,
                        label: `I am ${senderPerson.firstName}’s Grandfather`,
                        genHint: 'Grandparent generation',
                      },
                      {
                        id: 'cousin' as RelativeQuestionAnswer,
                        label: `I am ${senderPerson.firstName}’s Cousin`,
                        genHint: 'Family branch',
                      },
                    ].map((opt) => (
                      <div
                        key={opt.id}
                        onClick={() => setSelectedRelation(opt.id)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          selectedRelation === opt.id
                            ? 'bg-[#FFF0EB] border-coral shadow-xs'
                            : 'bg-white border-[#FFE2C8] hover:border-coral-soft'
                        }`}
                      >
                        <div>
                          <p className="font-bold text-brown text-xs">{opt.label}</p>
                          <p className="text-[10px] text-muted">{opt.genHint}</p>
                        </div>
                        {selectedRelation === opt.id && (
                          <span className="w-5 h-5 rounded-full bg-coral text-white flex items-center justify-center font-bold text-xs">
                            ✓
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="py-3 px-4 rounded-2xl font-bold text-muted bg-[#FFF0EB] active:scale-95"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 rounded-2xl font-bold text-white shadow-md active:scale-95"
                      style={{ background: 'linear-gradient(135deg, #52C78A, #5AADE0)' }}
                    >
                      Join & Connect Tree
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
