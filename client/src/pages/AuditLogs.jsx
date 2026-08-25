import React, { useState, useEffect } from 'react';
import { ShieldCheck, History, Search, Clock, User, Filter } from 'lucide-react';
import dayjs from 'dayjs';
import api from '../utils/api';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchAuditLogs = async () => {
      try {
        const res = await api.get('/audit');
        setLogs(res.data);
      } catch (err) {
        console.error('Failed to fetch audit logs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAuditLogs();
  }, []);

  const filteredLogs = logs.filter(l => 
    l.user?.toLowerCase().includes(search.toLowerCase()) ||
    l.module?.toLowerCase().includes(search.toLowerCase()) ||
    l.action?.toLowerCase().includes(search.toLowerCase()) ||
    l.details?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 bg-purple-100 text-purple-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-4 h-4 text-purple-700" />
          <span>ADMIN AUDIT TRAIL</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
          System Audit & Security Logs
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
          Track every bill creation, inventory update, settings change, and user activity with timestamped records.
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-3xl p-4 border border-purple-100 shadow-xs flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter audit logs by staff name, module (Billing, Inventory, Settings), or action..."
          className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none placeholder:text-slate-400"
        />
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-3xl border border-purple-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-purple-50/50 border-b border-purple-100 text-xs font-bold uppercase tracking-wider text-purple-900">
                <th className="p-4">Timestamp (IST)</th>
                <th className="p-4">Staff / User</th>
                <th className="p-4">Action Type</th>
                <th className="p-4">Module</th>
                <th className="p-4">Audit Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50 text-sm font-medium">
              {loading ? (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-slate-400">Loading security logs...</td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-slate-400">No audit log records found.</td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log._id} className="hover:bg-purple-50/30 transition">
                    <td className="p-4 text-xs font-mono text-slate-500">
                      {dayjs(log.createdAt).format('DD/MM/YYYY • h:mm:ss a')}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#1E1B26] text-white font-bold text-xs flex items-center justify-center">
                          {log.user?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-xs">{log.user}</div>
                          <div className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">{log.role}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="bg-purple-50 text-purple-900 border border-purple-200 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full">
                        {log.action}
                      </span>
                    </td>
                    <td className="p-4 text-xs font-bold text-slate-700">
                      {log.module}
                    </td>
                    <td className="p-4 text-xs text-slate-600">
                      {log.details}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditLogs;
