import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Pill, 
  FileText, 
  Receipt, 
  BarChart3, 
  Truck, 
  ShoppingBag, 
  UserCog, 
  Settings, 
  LogOut,
  Clock,
  X,
  ShieldCheck
} from 'lucide-react';
import dayjs from 'dayjs';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [timeStr, setTimeStr] = useState('');

  // Live IST system clock
  useEffect(() => {
    const updateTime = () => {
      setTimeStr(dayjs().format('DD/M/YYYY • h:mm:ss a'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSignOut = () => {
    logout();
    navigate('/login');
    if (onClose) onClose();
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'receptionist'] },
    { label: 'Buyers', path: '/buyers', icon: Users, roles: ['admin', 'receptionist'] },
    { label: 'Inventory', path: '/inventory', icon: Pill, roles: ['admin', 'receptionist'] },
    { label: 'Prescriptions', path: '/prescriptions', icon: FileText, roles: ['admin', 'receptionist'] },
    { label: 'Billing', path: '/billing', icon: Receipt, roles: ['admin', 'receptionist'] },
    { label: 'Reports', path: '/reports', icon: BarChart3, roles: ['admin'] },
    { label: 'Suppliers', path: '/suppliers', icon: Truck, roles: ['admin'] },
    { label: 'Orders', path: '/orders', icon: ShoppingBag, roles: ['admin'] },
    { label: 'Users', path: '/users', icon: UserCog, roles: ['admin'] },
    { label: 'Audit Logs', path: '/audit', icon: ShieldCheck, roles: ['admin'] },
    { label: 'Settings', path: '/settings', icon: Settings, roles: ['admin'] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(user?.role || 'receptionist'));

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs z-40 md:hidden animate-in fade-in duration-200"
        />
      )}

      <aside className={`w-64 bg-[#FAF8FC] border-r border-purple-100 h-screen fixed left-0 top-0 flex flex-col z-50 shadow-lg md:shadow-none transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        {/* Brand Header */}
        <div className="p-5 border-b border-purple-100 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="/logo.jpg" 
                alt="Life Care Logo" 
                className="w-10 h-10 rounded-2xl object-cover shadow-md border border-purple-200"
              />
              <div>
                <h1 className="font-serif font-bold text-slate-900 text-lg leading-tight tracking-tight">
                  {settings.pharmacyName ? settings.pharmacyName.split(' ')[0] + ' ' + (settings.pharmacyName.split(' ')[1] || '') : 'Life Care'}
                </h1>
                <p className="text-[9px] font-bold text-purple-700 uppercase tracking-widest">DRX PARVEJ KHAN STORE</p>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button 
              onClick={onClose}
              className="md:hidden text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-purple-100/50 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Live System Clock Widget */}
          <div className="bg-[#1E1B26] text-white rounded-2xl p-3 flex flex-col gap-1 border border-purple-900/40 shadow-sm">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400 uppercase tracking-wide">
              <Clock className="w-3 h-3" />
              <span>SYSTEM LIVE TIME (IST)</span>
            </div>
            <div className="font-mono text-xs font-semibold text-slate-200 tracking-tight">
              {timeStr || 'Loading clock...'}
            </div>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-4 py-2.5 rounded-full font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 font-semibold'
                      : 'bg-white border border-purple-100 text-slate-700 hover:bg-purple-50/60 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Pinned Bottom Sign Out Button */}
        <div className="p-4 border-t border-purple-100 bg-[#FAF8FC]">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-semibold text-sm bg-red-700 text-white hover:bg-red-800 transition-all duration-200 shadow-md shadow-red-700/20 active:scale-[0.98]"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
