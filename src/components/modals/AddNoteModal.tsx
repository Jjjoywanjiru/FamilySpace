import React, { useState } from 'react';
import { useFamily } from '../../store/FamilyContext';
import type { NoteType, VisibilityScope } from '../../types';

interface AddNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetPersonId: string;
  targetPersonName: string;
  isDeceased?: boolean;
}

export const AddNoteModal: React.FC<AddNoteModalProps> = ({
  isOpen,
  onClose,
  targetPersonId,
  targetPersonName,
  isDeceased,
}) => {
  const { addNote } = useFamily();

  const [noteType, setNoteType] = useState<NoteType>(isDeceased ? 'tribute' : 'general');
  const [visibility, setVisibility] = useState<VisibilityScope>('family');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setErrorMessage('Please enter both a title and content for this note.');
      return;
    }

    const noteColors: Record<NoteType, string> = {
      tribute: '#FFF4DD',
      memory: '#E8F9F0',
      question: '#F0ECFF',
      general: '#FFF0F7',
    };

    addNote({
      personId: targetPersonId,
      noteType,
      visibility,
      title: title.trim(),
      content: content.trim(),
      color: noteColors[noteType] || '#FFF4DD',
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
          <h2 className="font-display text-lg text-brown">
            {isDeceased ? 'Add Tribute' : `Note for ${targetPersonName}`}
          </h2>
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

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-brown block mb-1">Note Category</label>
              <select
                value={noteType}
                onChange={(e) => setNoteType(e.target.value as NoteType)}
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
              >
                <option value="general">General Note</option>
                <option value="memory">Cherished Memory</option>
                <option value="tribute">Memorial Tribute</option>
                <option value="question">Family Question</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-brown block mb-1">Privacy Scope</label>
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value as VisibilityScope)}
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
              >
                <option value="family">Visible to Family</option>
                <option value="private">Private (Only Me)</option>
                <option value="branch">Branch Only</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-bold text-brown block mb-1">Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Favorite sayings & wisdom"
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown outline-none font-semibold focus:border-coral"
            />
          </div>

          <div>
            <label className="font-bold text-brown block mb-1">Content *</label>
            <textarea
              rows={4}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your story or notes..."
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
              style={{ background: 'linear-gradient(135deg, #FF7B54, #FFAA33)' }}
            >
              Post Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
