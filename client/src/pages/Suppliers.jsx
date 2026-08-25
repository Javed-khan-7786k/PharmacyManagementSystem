import React, { useState, useEffect } from 'react';
import { Truck, Plus, Phone, Mail, MapPin, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Suppliers = () => {
  const { showToast } = useAuth();
  const [suppliers, setSuppliers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', company: '', phone: '', email: '', address: '' });

  const fetchSuppliers = async () => {
    try {
      const res = await api.get('/suppliers');
      setSuppliers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchSuppliers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/suppliers', formData);
      showToast(`Supplier '${formData.name}' registered`);
      setShowModal(false);
      setFormData({ name: '', company: '', phone: '', email: '', address: '' });
      fetchSuppliers();
    } catch (err) {
      showToast('Failed to add supplier', 'danger');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">Medicine Suppliers</h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Manage pharma distributor contacts and procurement channels.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-[#1E1B26] hover:bg-[#2A2636] text-white px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-md transition">
          <Plus className="w-4 h-4" /> Add Supplier
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {suppliers.map(s => (
          <div key={s._id} className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 font-bold flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-slate-900 text-base">{s.name}</h3>
                <p className="text-xs text-purple-700 font-bold">{s.company}</p>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-purple-50 font-medium">
              <p>Ph: <strong className="font-mono text-slate-800">{s.phone}</strong></p>
              <p>Email: {s.email || '—'}</p>
              <p>Address: {s.address || '—'}</p>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-purple-100 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-purple-100">
              <h3 className="font-serif font-bold text-slate-900 text-lg">Add New Supplier</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 p-1"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <input type="text" required placeholder="Supplier Name" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm" />
              <input type="text" required placeholder="Distributor / Company" value={formData.company} onChange={e=>setFormData({...formData, company: e.target.value})} className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm" />
              <input type="text" required placeholder="Phone Number" value={formData.phone} onChange={e=>setFormData({...formData, phone: e.target.value})} className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm" />
              <input type="email" placeholder="Email" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm" />
              <input type="text" placeholder="Address" value={formData.address} onChange={e=>setFormData({...formData, address: e.target.value})} className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm" />
              <div className="pt-3 flex justify-end gap-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-full border">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-[#1E1B26] text-white font-bold">Save Supplier</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Suppliers;
