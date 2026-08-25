import React, { useState, useEffect } from 'react';
import { 
  Pill, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  X, 
  Check, 
  AlertTriangle, 
  Clock, 
  Layers
} from 'lucide-react';
import dayjs from 'dayjs';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { useSocket } from '../context/SocketContext';
import api from '../utils/api';

const Inventory = () => {
  const { user, showToast } = useAuth();
  const { settings } = useSettings();
  const socket = useSocket();

  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showStockModal, setShowStockModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [additionalQty, setAdditionalQty] = useState(10);
  const [medicineToDelete, setMedicineToDelete] = useState(null);

  // Add/Edit medicine form
  const [formData, setFormData] = useState({
    name: '',
    genericName: '',
    category: 'General Medicine',
    rackLocation: 'Rack A-1',
    sku: '',
    batchNumber: '',
    quantity: 50,
    lowStockThreshold: 15,
    price: 50,
    expiryDate: dayjs().add(1, 'year').format('YYYY-MM-DD')
  });

  const fetchMedicines = async () => {
    try {
      const res = await api.get(`/medicines?search=${encodeURIComponent(search)}`);
      setMedicines(res.data);
    } catch (err) {
      console.error('Failed to fetch medicines:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, [search]);

  // Real-time socket sync
  useEffect(() => {
    if (!socket) return;
    const handleUpdate = () => {
      fetchMedicines();
    };
    socket.on('inventory_updated', handleUpdate);
    return () => {
      socket.off('inventory_updated', handleUpdate);
    };
  }, [socket]);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedMedicine) {
        await api.put(`/medicines/${selectedMedicine._id}`, formData);
        showToast(`Medicine '${formData.name}' updated successfully`);
      } else {
        await api.post('/medicines', formData);
        showToast(`Medicine '${formData.name}' added to inventory`);
      }
      setShowAddModal(false);
      setSelectedMedicine(null);
      resetForm();
      fetchMedicines();
    } catch (err) {
      showToast(err.response?.data?.message || 'Operation failed', 'danger');
    }
  };

  const handleUpdateStockSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMedicine) return;
    try {
      await api.put(`/medicines/${selectedMedicine._id}/stock`, {
        additionalQuantity: additionalQty
      });
      showToast(`Updated stock for ${selectedMedicine.name}`);
      setShowStockModal(false);
      setSelectedMedicine(null);
      fetchMedicines();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update stock', 'danger');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!medicineToDelete) return;
    try {
      await api.delete(`/medicines/${medicineToDelete._id}`);
      showToast('Medicine removed from inventory');
      setShowDeleteModal(false);
      setMedicineToDelete(null);
      fetchMedicines();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete medicine', 'danger');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      genericName: '',
      category: 'General Medicine',
      rackLocation: 'Rack A-1',
      sku: '',
      batchNumber: '',
      quantity: 50,
      lowStockThreshold: 15,
      price: 50,
      expiryDate: dayjs().add(1, 'year').format('YYYY-MM-DD')
    });
  };

  const openEditModal = (med) => {
    setSelectedMedicine(med);
    setFormData({
      name: med.name,
      genericName: med.genericName,
      category: med.category,
      rackLocation: med.rackLocation,
      sku: med.sku,
      batchNumber: med.batchNumber,
      quantity: med.quantity,
      lowStockThreshold: med.lowStockThreshold,
      price: med.price,
      expiryDate: dayjs(med.expiryDate).format('YYYY-MM-DD')
    });
    setShowAddModal(true);
  };

  const currency = settings.currencySymbol || '₹';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">Medicine Inventory</h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Track stock levels, add quantity, manage batches, and set reorder levels.
          </p>
        </div>

        <button
          onClick={() => { setSelectedMedicine(null); resetForm(); setShowAddModal(true); }}
          className="bg-[#1E1B26] hover:bg-[#2A2636] text-white px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-md transition active:scale-95"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ Add New Medicine</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-3xl p-4 border border-purple-100 shadow-xs flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by Medicine Name, generic name, SKU, rack..."
          className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none placeholder:text-slate-400"
        />
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-3xl border border-purple-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-purple-50/50 border-b border-purple-100 text-xs font-bold uppercase tracking-wider text-purple-900">
                <th className="p-4">Medicine Item</th>
                <th className="p-4">Rack Location</th>
                <th className="p-4">Quantity / Stock</th>
                <th className="p-4">Status</th>
                <th className="p-4">Unit Price</th>
                <th className="p-4">Batch / Expiry</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50 text-sm">
              {medicines.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400 font-medium">
                    No medicine items found in inventory.
                  </td>
                </tr>
              ) : (
                medicines.map((m) => {
                  const isLow = m.quantity <= m.lowStockThreshold && m.quantity > 0;
                  const isOut = m.quantity === 0;

                  return (
                    <tr key={m._id} className="hover:bg-purple-50/30 transition">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-purple-50 text-purple-700 font-bold text-xs flex items-center justify-center border border-purple-200">
                            <Pill className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-serif font-bold text-slate-900">{m.name}</div>
                            <div className="text-xs text-slate-500 italic">{m.genericName}</div>
                            <div className="text-[10px] font-mono text-slate-400 font-bold">SKU: {m.sku}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-xs font-semibold text-slate-700">
                        <span className="bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                          📍 {m.rackLocation}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold text-slate-800">
                        <div className="flex items-center gap-2">
                          <span>{m.quantity} Strips</span>
                          <button
                            onClick={() => { setSelectedMedicine(m); setAdditionalQty(10); setShowStockModal(true); }}
                            className="bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-200"
                            title="Update Stock Quantity"
                          >
                            + Stock
                          </button>
                        </div>
                      </td>
                      <td className="p-4">
                        {isOut ? (
                          <span className="bg-red-50 text-red-700 border border-red-200 text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5 w-max">
                            <span className="w-2 h-2 rounded-full bg-red-600"></span>
                            Out of Stock
                          </span>
                        ) : isLow ? (
                          <span className="bg-amber-50 text-amber-800 border border-amber-200 text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5 w-max">
                            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                            Low Stock
                          </span>
                        ) : (
                          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5 w-max">
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            In Stock
                          </span>
                        )}
                      </td>
                      <td className="p-4 font-bold text-emerald-700 text-base font-mono">
                        {currency}{m.price?.toFixed(2)}
                      </td>
                      <td className="p-4 text-xs text-slate-600 font-mono">
                        <div>Batch: <strong className="text-slate-800">{m.batchNumber}</strong></div>
                        <div className="text-slate-400">Exp: {dayjs(m.expiryDate).format('MMM YYYY')}</div>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openEditModal(m)}
                            className="bg-purple-50 hover:bg-purple-100 text-purple-900 p-2 rounded-full transition border border-purple-100"
                            title="Edit Details"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          {user?.role === 'admin' && (
                            <button
                              onClick={() => { setMedicineToDelete(m); setShowDeleteModal(true); }}
                              className="bg-red-50 text-red-600 hover:bg-red-100 p-2 rounded-full transition"
                              title="Delete Item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Medicine Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-purple-100 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-purple-100 mb-4">
              <h3 className="font-serif font-bold text-slate-900 text-lg">
                {selectedMedicine ? 'Edit Medicine Item' : 'Add New Medicine Item'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs font-medium">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Brand / Medicine Name*</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Dolo 650mg Paracetamol"
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Generic / Salt Composition*</label>
                <input
                  type="text"
                  required
                  value={formData.genericName}
                  onChange={(e) => setFormData({ ...formData, genericName: e.target.value })}
                  placeholder="e.g. Paracetamol 650mg"
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Analgesics"
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Rack Location</label>
                  <input
                    type="text"
                    value={formData.rackLocation}
                    onChange={(e) => setFormData({ ...formData, rackLocation: e.target.value })}
                    placeholder="Rack A-1"
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">SKU Code*</label>
                  <input
                    type="text"
                    required
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value.toUpperCase() })}
                    placeholder="MED-DOL-650"
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm uppercase font-mono focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Batch Number*</label>
                  <input
                    type="text"
                    required
                    value={formData.batchNumber}
                    onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value.toUpperCase() })}
                    placeholder="DL-2026C"
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm uppercase font-mono focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Quantity (Strips)</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Unit Price ({currency})*</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Reorder Limit</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.lowStockThreshold}
                    onChange={(e) => setFormData({ ...formData, lowStockThreshold: Number(e.target.value) })}
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Expiry Date*</label>
                <input
                  type="date"
                  required
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-purple-600"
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
                  Save Medicine
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Inventory Stock Modal */}
      {showStockModal && selectedMedicine && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-purple-100 animate-in zoom-in-95 duration-150 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-purple-100">
              <h3 className="font-serif font-bold text-slate-900 text-base">Update Inventory Stock</h3>
              <button onClick={() => setShowStockModal(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-purple-50/40 p-4 rounded-2xl border border-purple-100 space-y-1">
              <h4 className="font-bold text-slate-900 text-sm">{selectedMedicine.name}</h4>
              <p className="text-xs text-slate-500">Rack: {selectedMedicine.rackLocation} | SKU: {selectedMedicine.sku}</p>
              <div className="text-xs font-bold text-slate-700 pt-2">
                Current Stock: <span className="font-mono text-emerald-700 text-sm font-black">{selectedMedicine.quantity} Strips</span>
              </div>
            </div>

            <form onSubmit={handleUpdateStockSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Add Extra Stock Quantity (+/-)
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAdditionalQty(prev => prev - 5)}
                    className="w-10 h-10 rounded-full bg-purple-50 border border-purple-200 font-bold text-lg hover:bg-purple-100 flex items-center justify-center text-slate-700"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={additionalQty}
                    onChange={(e) => setAdditionalQty(Number(e.target.value))}
                    className="w-full text-center py-3 bg-white border border-purple-200 rounded-2xl text-lg font-mono font-bold text-slate-900 focus:ring-2 focus:ring-purple-600"
                  />
                  <button
                    type="button"
                    onClick={() => setAdditionalQty(prev => prev + 5)}
                    className="w-10 h-10 rounded-full bg-purple-50 border border-purple-200 font-bold text-lg hover:bg-purple-100 flex items-center justify-center text-slate-700"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Live calculated new total */}
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 flex justify-between items-center text-xs">
                <span className="font-bold text-emerald-800">New Total Stock Level:</span>
                <span className="font-mono font-black text-lg text-emerald-700">
                  {Math.max(0, selectedMedicine.quantity + additionalQty)} Strips
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowStockModal(false)}
                  className="px-4 py-2 rounded-full border border-slate-200 font-bold text-xs text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition shadow-md"
                >
                  Update Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-purple-100 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center text-xl">
              ⚠️
            </div>
            <h3 className="font-serif font-bold text-slate-900 text-lg">Remove Medicine Item</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to remove <strong>{medicineToDelete?.name}</strong> from inventory?
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-full border border-slate-200 font-bold text-xs text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-full bg-red-600 text-white font-bold text-xs hover:bg-red-700 transition"
              >
                Delete Medicine
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
