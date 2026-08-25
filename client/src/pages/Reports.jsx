import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, DollarSign, Calendar, FileSpreadsheet, Download } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import dayjs from 'dayjs';
import * as XLSX from 'xlsx';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import api from '../utils/api';

const Reports = () => {
  const { showToast } = useAuth();
  const { settings } = useSettings();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        setData(res.data);
      } catch (err) {
        console.error('Failed to load report analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const currency = settings.currencySymbol || '₹';

  const handleExportSalesReport = () => {
    if (!data?.monthlyChart) return;
    const worksheet = XLSX.utils.json_to_sheet(data.monthlyChart);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sales Revenue');
    XLSX.writeFile(workbook, `LifeCare_Revenue_Report_${dayjs().format('YYYY-MM-DD')}.xlsx`);
    showToast('Exported revenue report to Excel file');
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading reports data...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
            Financial & Sales Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Store revenue analytics, monthly trend reports, and financial summaries.
          </p>
        </div>

        <button
          onClick={handleExportSalesReport}
          className="bg-[#1E1B26] hover:bg-[#2A2636] text-white px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-md transition active:scale-95"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
          <span>Export Financial Report</span>
        </button>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Lifetime Revenue</span>
          <h3 className="text-3xl font-black text-slate-900 mt-1 font-mono">{currency}{data?.stats?.totalRevenue?.toLocaleString()}</h3>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Today's Counter Revenue</span>
          <h3 className="text-3xl font-black text-emerald-600 mt-1 font-mono">{currency}{data?.stats?.salesToday?.toLocaleString()}</h3>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Registered Patient Base</span>
          <h3 className="text-3xl font-black text-purple-700 mt-1">{data?.stats?.totalPatients} Patients</h3>
        </div>
      </div>

      {/* Revenue Chart Panel */}
      <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-xs space-y-4">
        <h3 className="font-serif font-bold text-slate-900 text-lg">Monthly Revenue Breakdown</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data?.monthlyChart}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3EEF8" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip formatter={(val) => [`${currency}${val}`, 'Revenue']} contentStyle={{ backgroundColor: '#1E1B26', color: '#fff', borderRadius: '16px' }} />
              <Bar dataKey="revenue" fill="#16A34A" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Reports;
