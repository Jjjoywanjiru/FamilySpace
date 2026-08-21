import React, { useState } from 'react';
import { useFamily } from '../../store/FamilyContext';
import type { RelationshipCategory, RelationshipType } from '../../types';

interface AddRelationshipModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSourcePersonId?: string;
}

export const AddRelationshipModal: React.FC<AddRelationshipModalProps> = ({
  isOpen,
  onClose,
  defaultSourcePersonId,
}) => {
  const { people, addRelationship } = useFamily();

  const [fromPersonId, setFromPersonId] = useState(defaultSourcePersonId || people[0]?.id || '');
  const [toPersonId, setToPersonId] = useState(people[1]?.id || '');
  const [relType, setRelType] = useState<RelationshipType>('biological_parent');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fromPersonId || !toPersonId) {
      setErrorMessage('Please select two family members.');
      return;
    }

    if (fromPersonId === toPersonId) {
      setErrorMessage('Cannot create a relationship between a person and themselves.');
      return;
    }

    const category: RelationshipCategory = [
      'biological_parent',
      'adoptive_parent',
      'foster_parent',
      'step_parent',
      'legal_guardian',
    ].includes(relType)
      ? 'lineage'
      : ['spouse', 'partner', 'ex_spouse'].includes(relType)
      ? 'union'
      : 'social';

    const result = addRelationship(fromPersonId, toPersonId, relType, category);
    if (!result.success) {
      setErrorMessage(result.error || 'Failed to create relationship.');
      return;
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="w-full max-w-[360px] bg-[#FFFBF5] rounded-[32px] overflow-hidden flex flex-col shadow-2xl"
        style={{ boxShadow: '0 20px 60px rgba(61,35,20,0.3)' }}
      >
        <div className="px-6 py-4 bg-[#FFE2C8] flex items-center justify-between border-b border-[#FFD0B0]">
          <h2 className="font-display text-lg text-brown">Connect Relatives</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-brown text-sm font-bold active:scale-90"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-2xl font-bold">
              {errorMessage}
            </div>
          )}

          <div>
            <label className="font-bold text-brown block mb-1">First Person (Subject / Parent)</label>
            <select
              value={fromPersonId}
              onChange={(e) => setFromPersonId(e.target.value)}
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            >
              {people.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.preferredName || `${p.firstName} ${p.lastName}`} (Gen {p.generation})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-bold text-brown block mb-1">Relationship Type</label>
            <select
              value={relType}
              onChange={(e) => setRelType(e.target.value as RelationshipType)}
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            >
              <optgroup label="Lineage (Parent → Child)">
                <option value="biological_parent">is Biological Parent of</option>
                <option value="adoptive_parent">is Adoptive Parent of</option>
                <option value="step_parent">is Step-Parent of</option>
                <option value="foster_parent">is Foster Parent of</option>
                <option value="legal_guardian">is Legal Guardian of</option>
              </optgroup>
              <optgroup label="Unions & Partnerships">
                <option value="spouse">is Spouse of</option>
                <option value="partner">is Partner of</option>
                <option value="ex_spouse">is Ex-Spouse of</option>
              </optgroup>
              <optgroup label="Social & Chosen Family">
                <option value="chosen_family">is Chosen Family of</option>
              </optgroup>
            </select>
          </div>

          <div>
            <label className="font-bold text-brown block mb-1">Second Person (Target / Child / Partner)</label>
            <select
              value={toPersonId}
              onChange={(e) => setToPersonId(e.target.value)}
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            >
              {people.map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === fromPersonId}>
                  {p.preferredName || `${p.firstName} ${p.lastName}`} (Gen {p.generation})
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 bg-[#E8F9F0] border border-[#95D5B2] rounded-2xl text-[11px] text-[#2D6A4F]">
            <p className="font-bold mb-0.5">Lineage Integrity Check</p>
            <p>The graph engine automatically checks for generational consistency and prevents cycles.</p>
          </div>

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
              style={{ background: 'linear-gradient(135deg, #52C78A, #5AADE0)' }}
            >
              Connect
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
