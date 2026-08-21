import { useState } from 'react';
import { FamilyProvider, useFamily } from './store/FamilyContext';
import type { Person } from './types';
import { TabBar, IconTree, IconBell } from './components';
import FamilyTreeScreen from './screens/FamilyTreeScreen';
import DashboardScreen from './screens/DashboardScreen';
import PersonProfileScreen from './screens/PersonProfileScreen';
import { FamilySpaceManagerModal } from './components/modals/FamilySpaceManagerModal';
import { UserSwitcherModal } from './components/modals/UserSwitcherModal';
import { NotificationsDrawer } from './components/modals/NotificationsDrawer';

function MainApp() {
  const { currentSpace, currentUser, people, unreadNotificationCount } = useFamily();

  const [activeTab, setActiveTab] = useState<'tree' | 'space' | 'profile'>('tree');
  const [profilePersonId, setProfilePersonId] = useState<string>(
    currentUser.claimedPersonId || people[0]?.id || 'person-ryan'
  );

  // Modals
  const [isSpaceModalOpen, setIsSpaceModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isNotifDrawerOpen, setIsNotifDrawerOpen] = useState(false);

  const activeProfilePerson = people.find((p) => p.id === profilePersonId) || people[0];

  const handleViewProfile = (person: Person) => {
    setProfilePersonId(person.id);
    setActiveTab('profile');
  };

  const handleDeepLink = (tab: 'tree' | 'space' | 'profile', targetId?: string) => {
    if (targetId) {
      setProfilePersonId(targetId);
    }
    setActiveTab(tab);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-0 sm:p-6 select-none font-sans"
      style={{ background: 'linear-gradient(135deg, #FFE2C8 0%, #F0ECFF 50%, #E5F4FF 100%)' }}
    >
      {/* Phone Frame */}
      <div
        className="w-full sm:w-[390px] h-screen sm:h-[844px] relative flex flex-col sm:rounded-[44px] overflow-hidden bg-[#FFF3E8]"
        style={{
          boxShadow: '0 32px 80px rgba(61,35,20,0.25), 0 0 0 1px rgba(61,35,20,0.08)',
        }}
      >
        {/* iOS / Mobile Status Bar */}
        <div
          className="flex items-center justify-between px-6 pt-3 pb-1 flex-shrink-0 bg-[#FFF3E8]"
        >
          <span className="text-xs font-bold text-brown">9:41</span>
          <div className="flex items-center gap-1.5 text-xs text-brown font-semibold">
            <span className="text-[10px]">5G</span>
            <span>100%</span>
          </div>
        </div>

        {/* Global App Navigation Bar */}
        <div
          className="px-4 py-2 flex items-center justify-between flex-shrink-0 bg-[#FFF3E8] border-b border-[#FFE2C8]"
        >
          {/* Space Switcher Pill */}
          <button
            onClick={() => setIsSpaceModalOpen(true)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-2xl bg-white/90 border border-[#FFE2C8] hover:border-coral transition-colors max-w-[190px] active:scale-95 shadow-xs"
          >
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center text-xs flex-shrink-0 bg-coral text-white"
            >
              <IconTree className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display text-xs text-brown truncate">
              {currentSpace.name.replace(/🌳|🌸/g, '').trim()}
            </span>
            <span className="text-[9px] text-muted font-bold">▼</span>
          </button>

          {/* User Persona & Notification Center */}
          <div className="flex items-center gap-2">
            {/* Notification trigger button */}
            <button
              onClick={() => setIsNotifDrawerOpen(true)}
              className="relative w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-brown active:scale-90 transition-transform shadow-xs border border-[#FFE2C8]"
              title="Notifications"
            >
              <IconBell className="w-4 h-4 text-brown" />
              {unreadNotificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-coral rounded-full flex items-center justify-center text-[9px] font-bold text-white">
                  {unreadNotificationCount}
                </span>
              )}
            </button>

            {/* Persona Switcher Pill */}
            <button
              onClick={() => setIsUserModalOpen(true)}
              className="flex items-center gap-1.5 pl-1 pr-2 py-0.5 rounded-full bg-white/90 border border-[#FFE2C8] hover:border-coral active:scale-95 transition-all shadow-xs"
              title="Switch user persona"
            >
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.fullName}
                className="w-6 h-6 rounded-full object-cover border border-coral"
              />
              <span className="text-[11px] font-bold text-brown truncate max-w-[65px]">
                {currentUser.fullName.split(' ')[0]}
              </span>
            </button>
          </div>
        </div>

        {/* Screen Content Viewport */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'tree' && (
            <FamilyTreeScreen
              onViewProfile={handleViewProfile}
              onOpenNotifications={() => setIsNotifDrawerOpen(true)}
            />
          )}
          {activeTab === 'space' && (
            <DashboardScreen onViewProfile={handleViewProfile} />
          )}
          {activeTab === 'profile' && activeProfilePerson && (
            <PersonProfileScreen
              person={activeProfilePerson}
              onBack={() => setActiveTab('tree')}
              onSelectRelative={handleViewProfile}
            />
          )}
        </div>

        {/* Bottom Tab Bar */}
        <TabBar active={activeTab} onChange={(t) => setActiveTab(t as any)} />

        {/* Global Modal Windows */}
        <FamilySpaceManagerModal
          isOpen={isSpaceModalOpen}
          onClose={() => setIsSpaceModalOpen(false)}
        />
        <UserSwitcherModal
          isOpen={isUserModalOpen}
          onClose={() => setIsUserModalOpen(false)}
        />
        <NotificationsDrawer
          isOpen={isNotifDrawerOpen}
          onClose={() => setIsNotifDrawerOpen(false)}
          onNavigateTab={handleDeepLink}
        />
      </div>

      {/* Desktop Helper Caption */}
      <div
        className="hidden sm:block absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-center font-semibold"
        style={{ color: 'rgba(61,35,20,0.45)' }}
      >
        Family Tree · Private Family Space
      </div>
    </div>
  );
}

export default function App() {
  return (
    <FamilyProvider>
      <MainApp />
    </FamilyProvider>
  );
}
