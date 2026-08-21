import React, { useState } from 'react';
import { useFamily } from '../../store/FamilyContext';

interface AddEventModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddEventModal: React.FC<AddEventModalProps> = ({ isOpen, onClose }) => {
  const { addEvent } = useFamily();

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('Sat, Oct 12 · 2:00 PM');
  const [location, setLocation] = useState('Central Park Picnic Area');
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState<string[]>(['Bring drinks & ice', 'Pick up folding chairs']);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleAddTask = () => {
    if (taskInput.trim()) {
      setTasks([...tasks, taskInput.trim()]);
      setTaskInput('');
    }
  };

  const handleRemoveTask = (idx: number) => {
    setTasks(tasks.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim()) {
      setErrorMessage('Please enter an event title and date.');
      return;
    }

    addEvent({
      title: title.trim(),
      date: date.trim(),
      location: location.trim() || 'TBD',
      emoji: '',
      tasks,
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
          <h2 className="font-display text-lg text-brown">Plan Family Event</h2>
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
            <label className="font-bold text-brown block mb-1">Event Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Thanksgiving Reunion"
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            />
          </div>

          <div>
            <label className="font-bold text-brown block mb-1">Date & Time *</label>
            <input
              type="text"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g. Sun, Nov 24 · 1:00 PM"
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            />
          </div>

          <div>
            <label className="font-bold text-brown block mb-1">Location / Venue</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Grandma's House / Rose Garden"
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            />
          </div>

          {/* Collaborative Tasks */}
          <div className="p-3 bg-[#FFF3E8] rounded-2xl border border-[#FFE2C8]">
            <label className="font-bold text-brown block mb-1.5">Planning Tasks / Potluck List</label>
            <div className="space-y-1.5 mb-2 max-h-28 overflow-y-auto">
              {tasks.map((t, i) => (
                <div key={i} className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-xl border border-[#FFE2C8]">
                  <span className="font-semibold text-brown-mid text-[11px] truncate">{t}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTask(i)}
                    className="text-red-500 font-bold ml-2 text-xs hover:scale-110"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTask();
                  }
                }}
                placeholder="Add task (e.g. Bake apple pie)..."
                className="flex-1 rounded-xl p-2 bg-white border border-[#FFE2C8] text-brown text-xs outline-none"
              />
              <button
                type="button"
                onClick={handleAddTask}
                className="px-3 py-2 bg-coral text-white font-bold rounded-xl text-xs"
              >
                + Add
              </button>
            </div>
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
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
