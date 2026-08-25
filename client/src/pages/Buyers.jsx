import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  Search, 
  FileSpreadsheet, 
  FileUp, 
  Plus, 
  History, 
  Trash2, 
  X, 
  Check, 
  Printer,
  Calendar,
  AlertCircle,
  MapPin,
  Phone,
  Mail,
  Receipt
} from 'lucide-react';
import * as XLSX from 'xlsx';
import dayjs from 'dayjs';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import ThermalReceipt from '../components/ThermalReceipt';
import api from '../utils/api';

const Buyers = () => {
  const { user, showToast } = useAuth();
  const { settings } = useSettings();
  const [buyers, setBuyers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [buyerHistoryData, setBuyerHistoryData] = useState(null);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [buyerToDelete, setBuyerToDelete] = useState(null);
  const [receiptToPrint, setReceiptToPrint] = useState(null);

  // Add buyer form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    medicalHistory: 'No chronic condition noted',
    allergies: 'No Allergies'
  });

  const fileInputRef = useRef(null);

  const fetchBuyers = async () => {
    try {
      const res = await api.get(`/buyers?search=${encodeURIComponent(search)}`);
      setBuyers(res.data);
    } catch (err) {
      console.error('Failed to fetch buyers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuyers();
  }, [search]);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/buyers', formData);
      showToast(`Buyer '${formData.name}' registered successfully`);
      setShowAddModal(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        medicalHistory: 'No chronic condition noted',
        allergies: 'No Allergies'
      });
      fetchBuyers();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to register buyer', 'danger');
    }
  };

  const handleOpenHistory = async (buyer) => {
    setSelectedBuyer(buyer);
    setShowHistoryModal(true);
    setHistoryLoading(true);
    try {
      const res = await api.get(`/buyers/${buyer._id}/history`);
      setBuyerHistoryData(res.data);
    } catch (err) {
      showToast('Failed to load buyer purchase history', 'danger');
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!buyerToDelete) return;
    try {
      await api.delete(`/buyers/${buyerToDelete._id}`);
      showToast('Buyer record deleted successfully');
      setShowDeleteModal(false);
      setBuyerToDelete(null);
      fetchBuyers();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete buyer record', 'danger');
    }
  };

  // Excel Export
  const handleExportExcel = () => {
    const dataToExport = buyers.map(b => ({
      'Patient Code': b.patientCode,
      'Full Name': b.name,
      'Phone Number': b.phone,
      'Email': b.email || 'N/A',
      'Address': b.address || 'N/A',
      'Medical History': b.medicalHistory,
      'Allergies': b.allergies,
      'Registered Date': dayjs(b.createdAt).format('DD/MM/YYYY')
    }));
    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Buyers');
    XLSX.writeFile(workbook, `LifeCare_Buyers_Directory_${dayjs().format('YYYY-MM-DD')}.xlsx`);
    showToast('Exported buyers directory to Excel file');
  };

  // Excel Import Parse
  const handleImportExcel = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const bstr = evt.target.result;
        const workbook = XLSX.read(bstr, { type: 'binary' });
        const wsname = workbook.SheetNames[0];
        const ws = workbook.Sheets[wsname];
        const rawData = XLSX.utils.sheet_to_json(ws);

        const formatted = rawData.map(row => ({
          name: row['Full Name'] || row['Name'] || row['name'],
          phone: String(row['Phone Number'] || row['Phone'] || row['phone'] || ''),
          email: row['Email'] || row['email'] || '',
          address: row['Address'] || row['address'] || '',
          medicalHistory: row['Medical History'] || 'No chronic condition noted',
          allergies: row['Allergies'] || 'No Allergies'
        })).filter(item => item.name && item.phone);

        if (formatted.length === 0) {
          showToast('No valid buyer records found in file', 'warning');
          return;
        }

        const res = await api.post('/buyers/import-excel', { buyers: formatted });
        showToast(res.data.message);
        fetchBuyers();
      } catch (err) {
        showToast('Failed to parse Excel file', 'danger');
      }
    };
    reader.readAsBinaryString(file);
  };

  const currency = settings.currencySymbol || '₹';

  return (
    <div className="space-y-6">
      {/* Dark Header Banner */}
      <div className="bg-[#1E1B26] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-purple-900/40 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2">
              <span>🏥 {settings.pharmacyName || 'LIFE CARE MEDICAL STORE'} • OFFICIAL DIRECTORY</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
              Buyers & Patient Management
            </h1>
            <p className="text-xs text-slate-300 font-medium mt-1">
              {settings.address || 'Lotan Bazar, Siddharthnagar, UP'} | Ph: {settings.phone}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleExportExcel}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-md transition active:scale-95"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Export Excel</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-md transition active:scale-95"
            >
              <FileUp className="w-4 h-4" />
              <span>Import Excel File</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImportExcel}
              accept=".xlsx, .xls, .csv"
              className="hidden"
            />
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-white text-slate-900 hover:bg-slate-100 px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-md transition active:scale-95"
            >
              <Plus className="w-4 h-4 text-purple-700" />
              <span>+ Add Buyer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search Filter Bar */}
      <div className="bg-white rounded-3xl p-4 border border-purple-100 shadow-xs flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by buyer name, phone number, or patient code..."
          className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none placeholder:text-slate-400"
        />
      </div>

      {/* Directory Table */}
      <div className="bg-white rounded-3xl border border-purple-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-purple-50/50 border-b border-purple-100 text-xs font-bold uppercase tracking-wider text-purple-900">
                <th className="p-4">Buyer Code / Name</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Email / Address</th>
                <th className="p-4">Medical History / Allergies</th>
                <th className="p-4">Reg. Date</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50 text-sm">
              {buyers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-400 font-medium">
                    No buyers found. Click 'Add Buyer' to get started.
                  </td>
                </tr>
              ) : (
                buyers.map((b) => (
                  <tr key={b._id} className="hover:bg-purple-50/30 transition">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#1E1B26] text-white font-bold text-sm flex items-center justify-center shadow-xs">
                          {b.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-serif font-bold text-slate-900">{b.name}</div>
                          <div className="text-xs font-mono text-purple-700 font-bold">{b.patientCode}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-mono font-medium text-slate-700">{b.phone}</td>
                    <td className="p-4 text-xs text-slate-600">
                      <div>{b.email || '—'}</div>
                      <div className="text-slate-400">{b.address || '—'}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <span className="inline-block bg-purple-50 text-purple-800 text-[11px] px-2.5 py-0.5 rounded-full font-semibold border border-purple-200">
                          {b.medicalHistory}
                        </span>
                        <span className="inline-block bg-amber-50 text-amber-800 text-[11px] px-2.5 py-0.5 rounded-full font-semibold border border-amber-200">
                          {b.allergies}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 text-xs text-slate-500 font-medium">
                      {dayjs(b.createdAt).format('DD/MM/YYYY')}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleOpenHistory(b)}
                          className="bg-purple-50 text-purple-800 hover:bg-purple-100 border border-purple-200 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition"
                        >
                          <History className="w-3.5 h-3.5" />
                          <span>History</span>
                        </button>
                        {user?.role === 'admin' && (
                          <button
                            onClick={() => { setBuyerToDelete(b); setShowDeleteModal(true); }}
                            className="bg-red-50 text-red-600 hover:bg-red-100 p-2 rounded-full transition"
                            title="Delete Buyer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Buyer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-purple-100 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-purple-100 mb-4">
              <h3 className="font-serif font-bold text-slate-900 text-lg">Register New Buyer / Patient</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs font-medium">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Buyer Full Name*</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Phone Number*</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="9876543210"
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ramesh@gmail.com"
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Lotan Bazar, Siddharthnagar"
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Medical History</label>
                  <input
                    type="text"
                    value={formData.medicalHistory}
                    onChange={(e) => setFormData({ ...formData, medicalHistory: e.target.value })}
                    placeholder="e.g. Hypertension"
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Known Allergies</label>
                  <input
                    type="text"
                    value={formData.allergies}
                    onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                    placeholder="e.g. Penicillin"
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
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
                  Save Buyer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Buyer Purchase History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150 space-y-6">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-purple-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#1E1B26] text-white font-black text-xl flex items-center justify-center">
                  {selectedBuyer?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-serif font-bold text-slate-900 text-xl">{selectedBuyer?.name}</h3>
                  <div className="text-xs text-slate-500 font-medium flex items-center gap-3 mt-0.5">
                    <span className="font-mono text-purple-700 font-bold">{selectedBuyer?.patientCode}</span>
                    <span>Ph: {selectedBuyer?.phone}</span>
                    <span>{selectedBuyer?.address || 'No address registered'}</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Spend</div>
                <div className="text-2xl font-black text-emerald-600 font-mono">
                  {currency}{buyerHistoryData?.summary?.totalSpend?.toFixed(2) || '0.00'}
                </div>
                <div className="text-[11px] text-slate-400 font-medium">Across {buyerHistoryData?.summary?.totalBills || 0} Bills</div>
              </div>
            </div>

            {historyLoading ? (
              <div className="p-8 text-center text-slate-500">Loading purchase history...</div>
            ) : (
              <>
                {/* Medicines Summary Grid */}
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-purple-700 mb-3">
                    Buyer Profile Medicines Summary
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {buyerHistoryData?.summary?.medicinesSummary?.length === 0 ? (
                      <div className="col-span-3 text-xs text-slate-400 p-4 border border-dashed rounded-2xl text-center">
                        No medicine purchase transactions found for this buyer yet.
                      </div>
                    ) : (
                      buyerHistoryData?.summary?.medicinesSummary?.map((med, idx) => (
                        <div key={idx} className="bg-purple-50/40 rounded-2xl p-3.5 border border-purple-100">
                          <h5 className="font-bold text-xs text-slate-900 truncate">{med.name}</h5>
                          <div className="flex justify-between items-center mt-2 text-xs">
                            <span className="text-slate-500">Total Qty: <strong className="text-slate-800 font-mono">{med.totalQty}</strong></span>
                            <span className="font-black text-emerald-700 font-mono">{currency}{med.totalSpent?.toFixed(2)}</span>
                          </div>
                          <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full mt-2">
                            Auto-Linked on Repeat Purchases
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Every Bill Breakdown */}
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-purple-700 mb-3">
                    Every Bill Transaction & Items Breakdown
                  </h4>
                  <div className="space-y-3">
                    {buyerHistoryData?.bills?.map((bill) => (
                      <div key={bill._id} className="border border-purple-100 rounded-2xl p-4 bg-white shadow-xs space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-slate-900 text-sm">{bill.invoiceNo}</span>
                            <span className="bg-emerald-100 text-emerald-800 font-extrabold px-2.5 py-0.5 rounded-full uppercase text-[10px]">
                              {bill.paymentMode}
                            </span>
                            <span className="text-slate-400">
                              {dayjs(bill.createdAt).format('DD/M/YYYY • h:mm:ss a')}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setReceiptToPrint(bill)}
                              className="bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 px-3 py-1 rounded-full font-bold text-xs flex items-center gap-1 transition"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>Thermal Receipt</span>
                            </button>
                            <span className="font-black text-sm text-emerald-600 font-mono">
                              {currency}{bill.netTotal?.toFixed(2)}
                            </span>
                          </div>
                        </div>

                        {/* Items list */}
                        <div className="divide-y divide-slate-100 text-xs">
                          {bill.items?.map((item, i) => (
                            <div key={i} className="py-1.5 flex justify-between">
                              <span className="font-semibold text-slate-800">{item.name}</span>
                              <div className="flex gap-4 font-mono">
                                <span>{item.qty} × {currency}{item.price}</span>
                                <span className="font-bold text-slate-900">{currency}{(item.qty * item.price).toFixed(2)}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="text-[11px] text-slate-400 pt-1 text-right">
                          Billed by: <strong className="text-slate-700">{bill.cashier?.name || 'Admin'}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowHistoryModal(false)}
                className="px-6 py-2.5 rounded-full bg-[#1E1B26] text-white font-bold text-xs hover:bg-[#2A2636] transition"
              >
                Close History
              </button>
            </div>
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
            <h3 className="font-serif font-bold text-slate-900 text-lg">Confirm Deletion (Admin Only)</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to delete buyer record for <strong>{buyerToDelete?.name}</strong>?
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
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Thermal Receipt Modal */}
      {receiptToPrint && (
        <ThermalReceipt
          bill={receiptToPrint}
          onClose={() => setReceiptToPrint(null)}
        />
      )}
    </div>
  );
};

export default Buyers;
