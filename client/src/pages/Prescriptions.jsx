import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Eye, 
  Check, 
  X, 
  Upload, 
  User, 
  Clock, 
  AlertCircle
} from 'lucide-react';
import dayjs from 'dayjs';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Prescriptions = () => {
  const { showToast } = useAuth();
  const [prescriptions, setPrescriptions] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState(null);

  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    notes: '',
    medicinesText: ''
  });

  const fetchPrescriptions = async () => {
    try {
      const res = await api.get('/prescriptions');
      setPrescriptions(res.data);
    } catch (err) {
      console.error('Failed to fetch prescriptions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const medicinesList = formData.medicinesText.split('\n').filter(Boolean).map(line => ({
        name: line.trim(),
        dosage: '1 Tab Daily',
        qty: 10
      }));

      await api.post('/prescriptions', {
        patientName: formData.patientName,
        doctorName: formData.doctorName,
        notes: formData.notes,
        medicines: medicinesList
      });

      showToast('Prescription logged successfully');
      setShowAddModal(false);
      setFormData({ patientName: '', doctorName: '', notes: '', medicinesText: '' });
      fetchPrescriptions();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to log prescription', 'danger');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/prescriptions/${id}/status`, { status });
      showToast(`Prescription status updated to ${status}`);
      fetchPrescriptions();
    } catch (err) {
      showToast('Failed to update status', 'danger');
    }
  };

  const filtered = prescriptions.filter(p => 
    p.patientName?.toLowerCase().includes(search.toLowerCase()) ||
    p.doctorName?.toLowerCase().includes(search.toLowerCase()) ||
    p.rxNo?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
            Doctor Prescriptions Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Log patient prescriptions, assign doctor notes, and update fulfillment status.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-[#1E1B26] hover:bg-[#2A2636] text-white px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-md transition active:scale-95"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ Add Prescription</span>
        </button>
      </div>

      {/* Search Filter Bar */}
      <div className="bg-white rounded-3xl p-4 border border-purple-100 shadow-xs flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by patient name, doctor name, Rx number..."
          className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none placeholder:text-slate-400"
        />
      </div>

      {/* Prescription Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-3 bg-white rounded-3xl p-8 border border-purple-100 text-center text-slate-400 text-sm">
            No prescriptions recorded yet.
          </div>
        ) : (
          filtered.map((p) => (
            <div key={p._id} className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-purple-700">{p.rxNo}</span>
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase border ${
                    p.status === 'Completed'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : p.status === 'Processing'
                      ? 'bg-purple-50 text-purple-800 border-purple-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}>
                    {p.status}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-slate-900 text-base">{p.patientName}</h3>
                <p className="text-xs text-slate-500 font-medium">Doctor: <strong className="text-slate-700">{p.doctorName}</strong></p>

                {/* Medicines List Preview */}
                <div className="bg-purple-50/40 p-3 rounded-2xl border border-purple-100 text-xs space-y-1">
                  <span className="font-bold text-[10px] text-purple-900 uppercase">Prescribed Medications:</span>
                  {p.medicines?.map((m, idx) => (
                    <div key={idx} className="flex justify-between text-slate-700">
                      <span>• {m.name}</span>
                      <span className="font-mono text-slate-500 text-[11px]">{m.dosage}</span>
                    </div>
                  ))}
                </div>

                {p.notes && (
                  <p className="text-xs text-slate-500 italic bg-slate-50 p-2 rounded-xl border border-slate-100">
                    "{p.notes}"
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-purple-50 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">{dayjs(p.createdAt).format('DD/MM/YYYY')}</span>
                
                <div className="flex items-center gap-1.5">
                  {p.status !== 'Completed' && (
                    <button
                      onClick={() => handleStatusChange(p._id, 'Completed')}
                      className="bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold transition"
                    >
                      Mark Completed
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedPrescription(p)}
                    className="bg-purple-50 text-purple-900 hover:bg-purple-100 border border-purple-200 p-1.5 rounded-full transition"
                    title="View Full Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Prescription Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-purple-100 animate-in zoom-in-95 duration-150 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-purple-100">
              <h3 className="font-serif font-bold text-slate-900 text-lg">Log Doctor Prescription</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs font-medium">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Patient Full Name*</label>
                <input
                  type="text"
                  required
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  placeholder="e.g. Anil Kumar"
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Doctor Name*</label>
                <input
                  type="text"
                  required
                  value={formData.doctorName}
                  onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                  placeholder="Dr. S. K. Gupta (MD)"
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Prescribed Medicines (One per line)</label>
                <textarea
                  rows="4"
                  required
                  value={formData.medicinesText}
                  onChange={(e) => setFormData({ ...formData, medicinesText: e.target.value })}
                  placeholder="Dolo 650mg&#10;Amoxyclav 625mg&#10;Limcee Vitamin C"
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Doctor Special Instructions</label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Take after meals twice daily"
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 rounded-full border border-slate-200 font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#1E1B26] text-white font-bold hover:bg-[#2A2636] transition shadow-md"
                >
                  Log Prescription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Prescription Detail Modal */}
      {selectedPrescription && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-purple-100 animate-in zoom-in-95 duration-150 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-purple-100">
              <div>
                <h3 className="font-serif font-bold text-slate-900 text-base">Prescription Details</h3>
                <span className="font-mono text-xs font-bold text-purple-700">{selectedPrescription.rxNo}</span>
              </div>
              <button onClick={() => setSelectedPrescription(null)} className="text-slate-400 hover:text-slate-700 p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-purple-50/50 p-3 rounded-2xl border border-purple-100 space-y-1">
                <p>Patient: <strong className="text-slate-900">{selectedPrescription.patientName}</strong></p>
                <p>Doctor: <strong className="text-slate-900">{selectedPrescription.doctorName}</strong></p>
                <p>Date: <strong className="text-slate-700">{dayjs(selectedPrescription.createdAt).format('DD/MM/YYYY')}</strong></p>
              </div>

              <div>
                <h5 className="font-bold text-slate-900 mb-2">Prescribed Medications List:</h5>
                <div className="border border-slate-200 rounded-2xl divide-y divide-slate-100 p-2 font-mono">
                  {selectedPrescription.medicines?.map((m, i) => (
                    <div key={i} className="py-1.5 flex justify-between">
                      <span className="font-bold text-slate-800">{m.name}</span>
                      <span className="text-slate-500">{m.dosage}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedPrescription(null)}
                className="px-5 py-2 rounded-full bg-[#1E1B26] text-white font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Prescriptions;
