import React, { useState } from 'react';
import { useFamily } from '../../store/FamilyContext';

interface FamilySpaceManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FamilySpaceManagerModal: React.FC<FamilySpaceManagerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    currentSpace,
    familySpaces,
    setCurrentSpace,
    createFamilySpace,
    joinFamilySpace,
    startFreshAsRyan,
    loadDemoFamily,
  } = useFamily();

  const [activeTab, setActiveTab] = useState<'switch' | 'create' | 'join'>('switch');
  const [newSpaceName, setNewSpaceName] = useState('');
  const [newSpaceDesc, setNewSpaceDesc] = useState('');
  const [inviteCodeInput, setInviteCodeInput] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; isError: boolean } | null>(
    null
  );

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentSpace.inviteCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleCreateSpace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpaceName.trim()) return;
    createFamilySpace(newSpaceName.trim(), newSpaceDesc.trim());
    setStatusMessage({ text: `Created ${newSpaceName}!`, isError: false });
    setActiveTab('switch');
  };

  const handleJoinSpace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteCodeInput.trim()) return;
    const res = joinFamilySpace(inviteCodeInput);
    setStatusMessage({ text: res.message, isError: !res.success });
    if (res.success) {
      setTimeout(() => {
        onClose();
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="w-full max-w-[370px] bg-[#FFFBF5] rounded-[32px] overflow-hidden flex flex-col shadow-2xl"
        style={{ boxShadow: '0 20px 60px rgba(61,35,20,0.3)' }}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#FFE2C8] flex items-center justify-between border-b border-[#FFD0B0]">
          <h2 className="font-display text-lg text-brown">Family Spaces</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-brown text-sm font-bold active:scale-90"
          >
            ✕
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="flex border-b border-[#FFE2C8] bg-white text-xs font-bold">
          <button
            onClick={() => setActiveTab('switch')}
            className={`flex-1 py-2.5 text-center transition-colors ${
              activeTab === 'switch'
                ? 'text-coral border-b-2 border-coral bg-[#FFF0EB]'
                : 'text-muted'
            }`}
          >
            My Spaces
          </button>
          <button
            onClick={() => setActiveTab('join')}
            className={`flex-1 py-2.5 text-center transition-colors ${
              activeTab === 'join'
                ? 'text-coral border-b-2 border-coral bg-[#FFF0EB]'
                : 'text-muted'
            }`}
          >
            Join Code
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`flex-1 py-2.5 text-center transition-colors ${
              activeTab === 'create'
                ? 'text-coral border-b-2 border-coral bg-[#FFF0EB]'
                : 'text-muted'
            }`}
          >
            + Create New
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs">
          {statusMessage && (
            <div
              className={`p-3 rounded-2xl font-bold flex items-center gap-2 ${
                statusMessage.isError
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}
            >
              <p className="flex-1">{statusMessage.text}</p>
            </div>
          )}

          {activeTab === 'switch' && (
            <div>
              <p className="font-bold text-muted uppercase text-[10px] tracking-wide mb-2">
                Active Family Space
              </p>

              {/* Current Invite Code Banner */}
              <div className="p-3 bg-[#FFF3E8] border border-[#FFE2C8] rounded-2xl mb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-brown text-xs">Family Invite Code</span>
                  <span className="text-[10px] text-coral font-bold bg-coral-light px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-mono font-bold text-lg text-brown tracking-wider">
                    {currentSpace.inviteCode}
                  </span>
                  <button
                    onClick={handleCopyCode}
                    className="px-3 py-1.5 bg-coral text-white font-bold rounded-xl text-xs active:scale-95 transition-transform"
                  >
                    {copiedCode ? 'Copied! ✓' : 'Copy Code'}
                  </button>
                </div>
                <p className="text-[10px] text-muted mt-1.5">
                  Share this code with relatives so they can choose how they are related.
                </p>
              </div>

              {/* Space List */}
              <p className="font-bold text-muted uppercase text-[10px] tracking-wide mb-2">
                All Connected Spaces ({familySpaces.length})
              </p>
              <div className="space-y-2">
                {familySpaces.map((space) => {
                  const isCurrent = space.id === currentSpace.id;
                  return (
                    <div
                      key={space.id}
                      onClick={() => setCurrentSpace(space)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        isCurrent
                          ? 'bg-[#FFF0EB] border-coral shadow-xs'
                          : 'bg-white border-[#FFE2C8] hover:border-coral-soft'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-brown text-sm">{space.name.replace(/🌳|🌸/g, '').trim()}</p>
                        <p className="text-[11px] text-muted line-clamp-1">{space.description}</p>
                        <p className="text-[10px] text-muted font-semibold mt-1">
                          {space.memberCount} members · Code: {space.inviteCode}
                        </p>
                      </div>
                      {isCurrent && (
                        <span className="w-5 h-5 rounded-full bg-coral text-white flex items-center justify-center font-bold text-xs">
                          ✓
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Mode Switchers */}
              <div className="pt-4 border-t border-[#FFE2C8] mt-4 space-y-2">
                <p className="font-bold text-muted uppercase text-[10px]">Testing Modes:</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      startFreshAsRyan();
                      onClose();
                    }}
                    className="p-2 bg-[#FFF0EB] border border-coral text-coral font-bold rounded-2xl text-[11px] text-center active:scale-95 shadow-xs"
                  >
                    Fresh Start (Ryan Only)
                  </button>
                  <button
                    onClick={() => {
                      loadDemoFamily();
                      onClose();
                    }}
                    className="p-2 bg-[#E8F9F0] border border-mint text-mint font-bold rounded-2xl text-[11px] text-center active:scale-95 shadow-xs"
                  >
                    Full Demo Tree
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'join' && (
            <form onSubmit={handleJoinSpace} className="space-y-3">
              <p className="text-muted leading-relaxed">
                Enter the private invite code provided by your family administrator to join their space.
              </p>
              <div>
                <label className="font-bold text-brown block mb-1">Invite Code</label>
                <input
                  type="text"
                  required
                  value={inviteCodeInput}
                  onChange={(e) => setInviteCodeInput(e.target.value)}
                  placeholder="e.g. RYAN-2026"
                  className="w-full text-center font-mono font-bold tracking-widest text-lg uppercase rounded-2xl p-3 bg-white border border-[#FFE2C8] text-brown outline-none focus:border-coral"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-2xl font-bold text-white shadow-md active:scale-95"
                style={{ background: 'linear-gradient(135deg, #FF7B54, #FFAA33)' }}
              >
                Join Family Space
              </button>
            </form>
          )}

          {activeTab === 'create' && (
            <form onSubmit={handleCreateSpace} className="space-y-3">
              <div>
                <label className="font-bold text-brown block mb-1">Space Name *</label>
                <input
                  type="text"
                  required
                  value={newSpaceName}
                  onChange={(e) => setNewSpaceName(e.target.value)}
                  placeholder="e.g. Walker Family Heritage"
                  className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
                />
              </div>
              <div>
                <label className="font-bold text-brown block mb-1">Description / Motto</label>
                <textarea
                  rows={3}
                  value={newSpaceDesc}
                  onChange={(e) => setNewSpaceDesc(e.target.value)}
                  placeholder="A private place to preserve our lineage and memories..."
                  className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-2xl font-bold text-white shadow-md active:scale-95"
                style={{ background: 'linear-gradient(135deg, #52C78A, #5AADE0)' }}
              >
                Create New Space
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
