import React, { useState, useEffect } from 'react';
import { MapPin, Bell, CheckCircle2, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import NotificationDropdown from './NotificationDropdown';
import api from '../utils/api';

const TopHeader = ({ onToggleSidebar }) => {
  const { user } = useAuth();
  const { settings } = useSettings();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        if (res.data && res.data.notifications) {
          setNotifications(res.data.notifications);
        }
      } catch (err) {
        console.warn('Could not fetch notifications');
      }
    };
    fetchNotifications();
  }, []);

  const handleCleanAll = () => {
    setNotifications([]);
    setShowNotifications(false);
  };

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : 'P';
  const roleLabel = user?.role === 'admin' ? 'ADMIN' : 'RECEPTIONIST';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md rounded-3xl border border-purple-100 p-3 sm:p-4 mb-6 flex items-center justify-between gap-3 shadow-md transition-all">
      {/* Left User Profile & Mobile Toggle */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          onClick={onToggleSidebar}
          className="md:hidden w-9 h-9 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-slate-700 hover:bg-purple-100 transition shrink-0"
          title="Toggle Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1E1B26] text-white font-black text-base sm:text-lg flex items-center justify-center shadow-md shrink-0 border-2 border-purple-200">
          {initial}
        </div>

        <div>
          <div className="font-serif font-bold text-slate-900 text-xs sm:text-base leading-tight truncate max-w-[150px] sm:max-w-none">
            {user?.name || 'Parvej Alam'} <span className="hidden sm:inline">({user?.role === 'admin' ? 'Store Admin' : 'Receptionist'})</span>
          </div>
          <div className="text-[9px] sm:text-[10px] font-bold text-purple-700 tracking-wider">
            {roleLabel}
          </div>
        </div>
      </div>

      {/* Right Action & Info Pills */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Store Location Badge */}
        <div className="hidden sm:flex bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-semibold items-center gap-1.5 shadow-xs">
          <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span className="truncate max-w-[160px] md:max-w-[240px]">{settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA'}</span>
        </div>

        {/* Bell Notification Toggle */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center text-slate-700 hover:bg-purple-100 transition relative shrink-0"
            title="Notifications"
          >
            <Bell className="w-4 h-4 text-purple-900" />
            {notifications.length > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-600 rounded-full ring-2 ring-white animate-pulse"></span>
            )}
          </button>

          {showNotifications && (
            <NotificationDropdown 
              notifications={notifications}
              onClose={() => setShowNotifications(false)}
              onCleanAll={handleCleanAll}
            />
          )}
        </div>

        {/* Certified Badge */}
        <div className="border border-emerald-600 text-emerald-700 bg-white px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold flex items-center gap-1 sm:gap-1.5 shadow-xs shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span className="hidden xs:inline">Life Care</span> Certified
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
