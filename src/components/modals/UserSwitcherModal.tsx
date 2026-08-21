import React from 'react';
import { useFamily } from '../../store/FamilyContext';

interface UserSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserSwitcherModal: React.FC<UserSwitcherModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, userPersonas, setCurrentUserPersona } = useFamily();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="w-full max-w-[360px] bg-[#FFFBF5] rounded-[32px] overflow-hidden flex flex-col shadow-2xl"
        style={{ boxShadow: '0 20px 60px rgba(61,35,20,0.3)' }}
      >
        <div className="px-6 py-4 bg-[#FFE2C8] flex items-center justify-between border-b border-[#FFD0B0]">
          <h2 className="font-display text-lg text-brown">Switch Active Persona</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-brown text-sm font-bold active:scale-90"
          >
            ✕
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-3 text-xs">
          <p className="text-muted leading-relaxed">
            Test how different roles experience the app. Permissions and tree perspective change based on the active user.
          </p>

          <div className="space-y-2">
            {userPersonas.map((persona) => {
              const isSelected = persona.id === currentUser.id;
              const roleColors: Record<string, string> = {
                owner: '#FF7B54',
                admin: '#5AADE0',
                historian: '#9B7FE8',
                member: '#52C78A',
                minor: '#FFAA33',
                viewer: '#B08070',
              };

              return (
                <div
                  key={persona.id}
                  onClick={() => {
                    setCurrentUserPersona(persona);
                    onClose();
                  }}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-[#FFF0EB] border-coral shadow-xs'
                      : 'bg-white border-[#FFE2C8] hover:border-coral-soft'
                  }`}
                >
                  <img
                    src={persona.avatarUrl}
                    alt={persona.fullName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-xs"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-brown text-sm truncate">{persona.fullName}</p>
                    <p className="text-[10px] text-muted truncate">{persona.email}</p>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase text-white"
                    style={{ backgroundColor: roleColors[persona.role] || '#FF7B54' }}
                  >
                    {persona.role}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
