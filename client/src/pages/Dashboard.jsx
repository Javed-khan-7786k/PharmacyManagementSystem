import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  DollarSign, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Users, 
  Pill, 
  Receipt, 
  FileText,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { useSocket } from '../context/SocketContext';
import api from '../utils/api';

const Dashboard = () => {
  const { user } = useAuth();
  const { settings } = useSettings();
  const socket = useSocket();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get('/dashboard/stats');
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Socket.io real-time update triggers
  useEffect(() => {
    if (!socket) return;
    const handleUpdate = () => {
      fetchDashboardData();
    };
    socket.on('bill_created', handleUpdate);
    socket.on('inventory_updated', handleUpdate);
    return () => {
      socket.off('bill_created', handleUpdate);
      socket.off('inventory_updated', handleUpdate);
    };
  }, [socket]);

  const currency = settings.currencySymbol || '₹';
  const isAdmin = user?.role === 'admin';

  const shortcuts = [
    { label: 'Create New Bill / POS', path: '/billing', icon: Receipt, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { label: 'Lookup Medicine Inventory', path: '/inventory', icon: Pill, color: 'bg-purple-50 text-purple-700 border-purple-200' },
    { label: 'Register New Buyer / Patient', path: '/buyers', icon: Users, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { label: 'Prescriptions & Orders', path: '/prescriptions', icon: FileText, color: 'bg-amber-50 text-amber-800 border-amber-200' },
  ];

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-500 font-medium">
        Loading real-time dashboard stats...
      </div>
    );
  }

  const { stats, monthlyChart } = data || {};

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
          Pharmacy Dashboard
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
          Real-time metrics, revenue analytics, and quick inventory shortcuts.
        </p>
      </div>

      {/* Role-Aware Stat Cards (4 in a row) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isAdmin ? (
          <>
            {/* Total Revenue */}
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Revenue (All-Time)</p>
                <h3 className="text-2xl font-black text-slate-900 mt-1 font-mono">
                  {currency}{stats?.totalRevenue?.toLocaleString()}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            {/* Sales Today */}
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Sales Today</p>
                <h3 className="text-2xl font-black text-emerald-600 mt-1 font-mono">
                  {currency}{stats?.salesToday?.toLocaleString()}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            {/* Low Stock Count */}
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Low Stock Medicines</p>
                <h3 className="text-2xl font-black text-red-600 mt-1">
                  {stats?.lowStockCount} Items
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>

            {/* Expiring Count */}
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Expiring Medicines</p>
                <h3 className="text-2xl font-black text-amber-600 mt-1">
                  {stats?.expiringCount} Items
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Registered Patients */}
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Registered Patients</p>
                <h3 className="text-2xl font-black text-slate-900 mt-1">
                  {stats?.totalPatients} Patients
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
            </div>

            {/* Available Medicines */}
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Available Medicines</p>
                <h3 className="text-2xl font-black text-emerald-600 mt-1">
                  {stats?.availableMedicinesCount} Types
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <Pill className="w-6 h-6" />
              </div>
            </div>

            {/* Today Counter Revenue */}
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Today's Counter Revenue</p>
                <h3 className="text-2xl font-black text-purple-700 mt-1 font-mono">
                  {currency}{stats?.salesToday?.toLocaleString()}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Analytics Chart & Shortcuts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Revenue Overview Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-purple-100 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-slate-900">Monthly Revenue Overview</h3>
              <p className="text-xs text-slate-500 font-medium">Sales trends over the past 6 months</p>
            </div>
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold">
              <RefreshCw className="w-3.5 h-3.5 text-emerald-600 animate-spin" />
              <span>Live DB Sync</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyChart} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16A34A" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#16A34A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3EEF8" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip 
                  formatter={(val) => [`${currency}${val}`, 'Revenue']}
                  contentStyle={{ backgroundColor: '#1E1B26', color: '#fff', borderRadius: '16px', border: 'none' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#16A34A" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Shortcuts Panel */}
        <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-serif font-bold text-slate-900 mb-1">Quick Shortcuts</h3>
            <p className="text-xs text-slate-500 font-medium mb-4">Fast access to core pharmacy modules</p>
            
            <div className="space-y-3">
              {shortcuts.map((sc, idx) => {
                const Icon = sc.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => navigate(sc.path)}
                    className="w-full p-3.5 rounded-2xl border border-purple-100 hover:border-purple-300 hover:bg-purple-50/50 transition flex items-center justify-between text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${sc.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-800 group-hover:text-purple-900 transition">
                        {sc.label}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-700 group-hover:translate-x-1 transition-all" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
