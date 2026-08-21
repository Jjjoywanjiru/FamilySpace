import React, { useState } from 'react';
import { useFamily } from '../../store/FamilyContext';

interface AddMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTaggedPersonId?: string;
}

export const AddMemoryModal: React.FC<AddMemoryModalProps> = ({
  isOpen,
  onClose,
  defaultTaggedPersonId,
}) => {
  const { people, addMemory } = useFamily();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('Summer 2021');
  const [taggedIds, setTaggedIds] = useState<string[]>(
    defaultTaggedPersonId ? [defaultTaggedPersonId] : []
  );
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const toggleTagPerson = (id: string) => {
    if (taggedIds.includes(id)) {
      setTaggedIds(taggedIds.filter((tid) => tid !== id));
    } else {
      setTaggedIds([...taggedIds, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setErrorMessage('Please provide a title and memory description.');
      return;
    }

    addMemory({
      title: title.trim(),
      description: description.trim(),
      date: date.trim() || 'Family Memory',
      emoji: '',
      taggedPersonIds: taggedIds,
      color: '#E8F9F0',
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="w-full max-w-[360px] bg-[#FFFBF5] rounded-[32px] overflow-hidden flex flex-col shadow-2xl"
        style={{ boxShadow: '0 20px 60px rgba(61,35,20,0.3)' }}
      >
        <div className="px-6 py-4 bg-[#FFE2C8] flex items-center justify-between border-b border-[#FFD0B0]">
          <h2 className="font-display text-lg text-brown">Share Family Memory</h2>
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
            <label className="font-bold text-brown block mb-1">Memory Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Grandma's Garden Tea Party"
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            />
          </div>

          <div>
            <label className="font-bold text-brown block mb-1">When did this happen?</label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g. July 2018 or Christmas 2015"
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            />
          </div>

          <div>
            <label className="font-bold text-brown block mb-1">Tag Family Members Involved</label>
            <div className="flex gap-1.5 flex-wrap max-h-24 overflow-y-auto p-1">
              {people.map((p) => {
                const isTagged = taggedIds.includes(p.id);
                return (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => toggleTagPerson(p.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                      isTagged
                        ? 'bg-mint text-white shadow-xs'
                        : 'bg-white border border-[#FFE2C8] text-muted'
                    }`}
                  >
                    {p.preferredName || p.firstName} {isTagged ? '✓' : '+'}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="font-bold text-brown block mb-1">Story / Details *</label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the memory so family members can read and cherish it..."
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral resize-none"
            />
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
              Share Memory
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
