import React, { useState, useEffect } from 'react';
import { UserCog, Plus, ShieldCheck, UserCheck, Trash2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const UsersPage = () => {
  const { showToast } = useAuth();
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'receptionist' });

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/users', formData);
      showToast(`Staff user '${formData.name}' created successfully`);
      setShowModal(false);
      setFormData({ name: '', email: '', password: '', role: 'receptionist' });
      fetchUsers();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to create user', 'danger');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">Staff & User Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Manage store accounts and receptionist access permissions.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-[#1E1B26] hover:bg-[#2A2636] text-white px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-md transition">
          <Plus className="w-4 h-4" /> Add Staff Account
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-purple-100 shadow-xs overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-purple-50/50 border-b border-purple-100 text-xs font-bold uppercase tracking-wider text-purple-900">
              <th className="p-4">Staff Name</th>
              <th className="p-4">Email Address</th>
              <th className="p-4">Assigned Role</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-50 text-sm">
            {users.map(u => (
              <tr key={u._id} className="hover:bg-purple-50/30 transition">
                <td className="p-4 font-serif font-bold text-slate-900 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1E1B26] text-white font-bold text-xs flex items-center justify-center">
                    {u.name?.charAt(0).toUpperCase()}
                  </div>
                  <span>{u.name}</span>
                </td>
                <td className="p-4 font-mono text-slate-700 text-xs">{u.email}</td>
                <td className="p-4">
                  <span className={`text-xs font-extrabold px-3 py-1 rounded-full border ${
                    u.role === 'admin' ? 'bg-purple-50 text-purple-800 border-purple-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  }`}>
                    {u.role === 'admin' ? 'STORE ADMIN' : 'RECEPTIONIST'}
                  </span>
                </td>
                <td className="p-4 text-xs font-bold text-emerald-600">Active Account</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-purple-100 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-purple-100">
              <h3 className="font-serif font-bold text-slate-900 text-lg">Create Staff User</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 p-1"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <input type="text" required placeholder="Staff Full Name" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm" />
              <input type="email" required placeholder="Email Address" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm" />
              <input type="password" required placeholder="Account Password" value={formData.password} onChange={e=>setFormData({...formData, password: e.target.value})} className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm" />
              <select value={formData.role} onChange={e=>setFormData({...formData, role: e.target.value})} className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-bold">
                <option value="receptionist">Receptionist (Restricted Access)</option>
                <option value="admin">Store Admin (Full Access)</option>
              </select>
              <div className="pt-3 flex justify-end gap-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-full border">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-[#1E1B26] text-white font-bold">Create Account</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
