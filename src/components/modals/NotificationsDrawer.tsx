import React from 'react';
import { useFamily } from '../../store/FamilyContext';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: 'tree' | 'space' | 'profile', targetId?: string) => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
}) => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useFamily();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      <div
        className="w-full max-w-[340px] h-full bg-[#FFFBF5] shadow-2xl flex flex-col animate-slide-left"
        style={{ borderTopLeftRadius: '28px', borderBottomLeftRadius: '28px' }}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#FFE2C8] flex items-center justify-between border-b border-[#FFD0B0]">
          <h2 className="font-display text-lg text-brown">Notifications</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-brown text-sm font-bold active:scale-90"
          >
            ✕
          </button>
        </div>

        {/* Action bar */}
        <div className="px-5 py-2.5 bg-white border-b border-[#FFE2C8] flex items-center justify-between text-xs">
          <span className="font-bold text-muted">
            {notifications.filter((n) => !n.isRead).length} unread
          </span>
          <button
            onClick={markAllNotificationsRead}
            className="text-coral font-bold hover:underline"
          >
            Mark all read
          </button>
        </div>

        {/* Notification List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 text-xs">
          {notifications.length === 0 ? (
            <div className="text-center py-10 text-muted">
              <p className="font-bold">You're all caught up</p>
              <p className="text-[11px]">No new notifications at this time.</p>
            </div>
          ) : (
            notifications.map((notif) => {
              return (
                <div
                  key={notif.id}
                  onClick={() => {
                    markNotificationRead(notif.id);
                    onNavigateTab(notif.deepLinkTab, notif.deepLinkTargetId);
                    onClose();
                  }}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                    !notif.isRead
                      ? 'bg-[#FFF0EB] border-coral shadow-xs'
                      : 'bg-white border-[#FFE2C8] opacity-75'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <p className="font-bold text-brown text-xs truncate">{notif.title.replace(/🌳|🎂|✨|🏡|🎉/g, '').trim()}</p>
                    {!notif.isRead && (
                      <span className="w-2 h-2 rounded-full bg-coral flex-shrink-0 ml-2 mt-1" />
                    )}
                  </div>
                  <p className="text-brown-mid text-[11px] leading-tight mb-1.5">{notif.body.replace(/🎂|✨|🏡|🎉/g, '').trim()}</p>
                  <span className="text-[9px] text-muted font-semibold">{notif.createdAt}</span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
