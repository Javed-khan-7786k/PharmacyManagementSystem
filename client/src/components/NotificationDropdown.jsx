import React from 'react';
import { Bell, CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const NotificationDropdown = ({ notifications = [], onClose, onCleanAll }) => {
  return (
    <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
      {/* Dropdown Header */}
      <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-sm">
          <Bell className="w-4 h-4 text-emerald-400" />
          <span>🔔 NOTIFICATIONS</span>
          <span className="bg-emerald-600 text-white text-xs px-2 py-0.5 rounded-full font-extrabold">
            {notifications.length} New
          </span>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Notifications List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 p-2">
        {notifications.length === 0 ? (
          <div className="p-6 text-center text-slate-400 text-xs font-medium">
            No new notifications right now.
          </div>
        ) : (
          notifications.map((n, idx) => (
            <div key={n._id || idx} className="p-3 hover:bg-slate-50 rounded-xl transition flex gap-3 items-start">
              <div className="mt-1">
                {n.type === 'danger' ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 block ring-4 ring-red-100"></span>
                ) : n.type === 'warning' ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 block ring-4 ring-amber-100"></span>
                ) : (
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block ring-4 ring-emerald-100"></span>
                )}
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-slate-900">{n.title}</h4>
                <p className="text-xs text-slate-600 mt-0.5 leading-snug">{n.message}</p>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  {n.createdAt ? dayjs(n.createdAt).fromNow() : 'Just now'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Dropdown Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
        <button 
          onClick={onCleanAll} 
          className="text-red-600 hover:text-red-800 px-3 py-1.5 rounded-full hover:bg-red-50 transition"
        >
          Clean All
        </button>
        <button 
          onClick={onClose} 
          className="text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-full hover:bg-slate-200 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default NotificationDropdown;
