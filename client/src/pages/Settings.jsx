import React, { useState, useEffect } from 'react';
import { 
  Settings as SettingsIcon, 
  Save, 
  CheckCircle2, 
  CreditCard, 
  QrCode, 
  Banknote, 
  Globe, 
  Lock, 
  ShieldCheck,
  Building,
  Printer
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

const SettingsPage = () => {
  const { user, showToast } = useAuth();
  const { settings, updateSettings } = useSettings();
  const isAdmin = user?.role === 'admin';

  const [activeTab, setActiveTab] = useState('general'); // 'general' | 'payments'

  const [formData, setFormData] = useState({
    pharmacyName: settings.pharmacyName || 'Life Care Medical Store',
    address: settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA',
    phone: settings.phone || '+91 98765 43210',
    email: settings.email || 'contact@lifecare.com',
    gstNo: settings.gstNo || '09AAAAA0000A1Z5',
    currencySymbol: settings.currencySymbol || '₹',
    taxRatePercent: settings.taxRatePercent !== undefined ? settings.taxRatePercent : 5,
    thermalHeaderNote: settings.thermalHeaderNote || 'Parvej Alam (Store Admin) • Certified Pharmacist',
    thermalFooterNote: settings.thermalFooterNote || 'Thank you for choosing Life Care Medical Store! Get well soon.',
    paymentMethods: {
      cash: {
        enabled: settings.paymentMethods?.cash?.enabled ?? true,
        instructions: settings.paymentMethods?.cash?.instructions || 'Accept cash payments at the billing counter.'
      },
      upi: {
        enabled: settings.paymentMethods?.upi?.enabled ?? true,
        upiId: settings.paymentMethods?.upi?.upiId || 'parvejkhan7786king-2@okicici',
        merchantName: settings.paymentMethods?.upi?.merchantName || 'Life Care Medical Store'
      },
      card: {
        enabled: settings.paymentMethods?.card?.enabled ?? true,
        terminalName: settings.paymentMethods?.card?.terminalName || 'Pine Labs POS Terminal'
      },
      onlineGateway: {
        enabled: settings.paymentMethods?.onlineGateway?.enabled ?? false,
        provider: settings.paymentMethods?.onlineGateway?.provider || 'Razorpay',
        keyId: settings.paymentMethods?.onlineGateway?.keyId || '',
        secretKey: settings.paymentMethods?.onlineGateway?.secretKey || ''
      }
    }
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        pharmacyName: settings.pharmacyName || 'Life Care Medical Store',
        address: settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA',
        phone: settings.phone || '+91 98765 43210',
        email: settings.email || 'contact@lifecare.com',
        gstNo: settings.gstNo || '09AAAAA0000A1Z5',
        currencySymbol: settings.currencySymbol || '₹',
        taxRatePercent: settings.taxRatePercent !== undefined ? settings.taxRatePercent : 5,
        thermalHeaderNote: settings.thermalHeaderNote || 'Parvej Alam (Store Admin) • Certified Pharmacist',
        thermalFooterNote: settings.thermalFooterNote || 'Thank you for choosing Life Care Medical Store! Get well soon.',
        paymentMethods: {
          cash: {
            enabled: settings.paymentMethods?.cash?.enabled ?? true,
            instructions: settings.paymentMethods?.cash?.instructions || 'Accept cash payments at the billing counter.'
          },
          upi: {
            enabled: settings.paymentMethods?.upi?.enabled ?? true,
            upiId: settings.paymentMethods?.upi?.upiId || '9876543210@upi',
            merchantName: settings.paymentMethods?.upi?.merchantName || 'Life Care Medical Store'
          },
          card: {
            enabled: settings.paymentMethods?.card?.enabled ?? true,
            terminalName: settings.paymentMethods?.card?.terminalName || 'Pine Labs POS Terminal'
          },
          onlineGateway: {
            enabled: settings.paymentMethods?.onlineGateway?.enabled ?? false,
            provider: settings.paymentMethods?.onlineGateway?.provider || 'Razorpay',
            keyId: settings.paymentMethods?.onlineGateway?.keyId || '',
            secretKey: settings.paymentMethods?.onlineGateway?.secretKey || ''
          }
        }
      });
    }
  }, [settings]);

  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAdmin) {
      showToast('Only Store Admin can update settings', 'warning');
      return;
    }
    setIsSaving(true);
    try {
      await updateSettings(formData);
      showToast('Pharmacy & Payment settings updated successfully!');
    } catch (err) {
      showToast('Failed to save settings', 'danger');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
            Pharmacy Store & Payment Settings
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Configure pharmacy profile, thermal receipt notes, and payment gateways.
          </p>
        </div>

        {/* Tab Selection Pill Bar */}
        <div className="bg-white p-1 rounded-full border border-purple-100 flex items-center gap-1 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab('general')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition ${
              activeTab === 'general'
                ? 'bg-[#1E1B26] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Store Profile
          </button>
          
          {isAdmin && (
            <button
              type="button"
              onClick={() => setActiveTab('payments')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === 'payments'
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'text-purple-700 hover:text-purple-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Payment Methods (Admin)</span>
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* TAB 1: General Store Profile */}
        {activeTab === 'general' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-xs space-y-6 text-xs font-medium">
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-slate-900 text-lg border-b border-purple-100 pb-2 flex items-center gap-2">
                <Building className="w-5 h-5 text-purple-700" />
                <span>Store Profile & Tax Info</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Pharmacy / Medical Store Name*</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.pharmacyName} 
                    onChange={e => setFormData({...formData, pharmacyName: e.target.value})} 
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-bold focus:ring-2 focus:ring-purple-600" 
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">GST Registration No.*</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.gstNo} 
                    onChange={e => setFormData({...formData, gstNo: e.target.value})} 
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-mono uppercase focus:ring-2 focus:ring-purple-600" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Contact Phone Number*</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.phone} 
                    onChange={e => setFormData({...formData, phone: e.target.value})} 
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-mono focus:ring-2 focus:ring-purple-600" 
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Store Email Address</label>
                  <input 
                    type="email" 
                    value={formData.email} 
                    onChange={e => setFormData({...formData, email: e.target.value})} 
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:ring-2 focus:ring-purple-600" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Store Address (Appears on Thermal Receipts)*</label>
                <input 
                  type="text" 
                  required 
                  value={formData.address} 
                  onChange={e => setFormData({...formData, address: e.target.value})} 
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-medium focus:ring-2 focus:ring-purple-600" 
                />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-purple-100">
              <h3 className="font-serif font-bold text-slate-900 text-lg border-b border-purple-100 pb-2 flex items-center gap-2">
                <Printer className="w-5 h-5 text-emerald-600" />
                <span>POS Thermal Receipt Configurations</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Currency Symbol*</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.currencySymbol} 
                    onChange={e => setFormData({...formData, currencySymbol: e.target.value})} 
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-bold focus:ring-2 focus:ring-purple-600" 
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Default GST Tax Rate (%)*</label>
                  <input 
                    type="number" 
                    step="0.1" 
                    required 
                    value={formData.taxRatePercent} 
                    onChange={e => setFormData({...formData, taxRatePercent: Number(e.target.value)})} 
                    className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm font-mono font-bold focus:ring-2 focus:ring-purple-600" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Thermal Receipt Header Note</label>
                <input 
                  type="text" 
                  value={formData.thermalHeaderNote} 
                  onChange={e => setFormData({...formData, thermalHeaderNote: e.target.value})} 
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:ring-2 focus:ring-purple-600" 
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Thermal Receipt Footer Note</label>
                <input 
                  type="text" 
                  value={formData.thermalFooterNote} 
                  onChange={e => setFormData({...formData, thermalFooterNote: e.target.value})} 
                  className="w-full p-3 bg-slate-50 border border-purple-100 rounded-2xl text-slate-900 text-sm focus:ring-2 focus:ring-purple-600" 
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Payment Methods Configuration (Admin Only!) */}
        {activeTab === 'payments' && isAdmin && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-xs space-y-6 text-xs font-medium">
            <div className="border-b border-purple-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-slate-900 text-lg flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-purple-700" />
                  <span>Payment Gateway Configurations (Admin View)</span>
                </h3>
                <p className="text-slate-500 font-medium text-xs mt-0.5">
                  Enable or disable payment options visible on the POS billing counter.
                </p>
              </div>
              <span className="bg-purple-100 text-purple-800 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full border border-purple-200">
                ADMIN RESTRICTED
              </span>
            </div>

            {/* 1. Cash Payment Method */}
            <div className="bg-purple-50/40 p-5 rounded-2xl border border-purple-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                    <Banknote className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Cash Payment at Counter</h4>
                    <p className="text-[11px] text-slate-500">Physical currency collection at billing counter</p>
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.paymentMethods.cash.enabled}
                    onChange={(e) => setFormData({
                      ...formData,
                      paymentMethods: {
                        ...formData.paymentMethods,
                        cash: { ...formData.paymentMethods.cash, enabled: e.target.checked }
                      }
                    })}
                    className="w-5 h-5 accent-emerald-600 rounded"
                  />
                  <span className="font-bold text-xs text-slate-800">Enabled</span>
                </label>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Cash Billing Instructions</label>
                <input
                  type="text"
                  value={formData.paymentMethods.cash.instructions}
                  onChange={(e) => setFormData({
                    ...formData,
                    paymentMethods: {
                      ...formData.paymentMethods,
                      cash: { ...formData.paymentMethods.cash, instructions: e.target.value }
                    }
                  })}
                  className="w-full p-2.5 bg-white border border-purple-100 rounded-xl text-slate-900 text-xs font-medium"
                />
              </div>
            </div>

            {/* 2. UPI / QR Code Payment Method */}
            <div className="bg-purple-50/40 p-5 rounded-2xl border border-purple-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-700 text-white flex items-center justify-center">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">UPI & QR Code Scanner Payment</h4>
                    <p className="text-[11px] text-slate-500">Google Pay, PhonePe, Paytm, BHIM instant QR code</p>
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.paymentMethods.upi.enabled}
                    onChange={(e) => setFormData({
                      ...formData,
                      paymentMethods: {
                        ...formData.paymentMethods,
                        upi: { ...formData.paymentMethods.upi, enabled: e.target.checked }
                      }
                    })}
                    className="w-5 h-5 accent-purple-700 rounded"
                  />
                  <span className="font-bold text-xs text-slate-800">Enabled</span>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">UPI VPA ID (Virtual Payment Address)*</label>
                  <input
                    type="text"
                    value={formData.paymentMethods.upi.upiId}
                    onChange={(e) => setFormData({
                      ...formData,
                      paymentMethods: {
                        ...formData.paymentMethods,
                        upi: { ...formData.paymentMethods.upi, upiId: e.target.value }
                      }
                    })}
                    placeholder="9876543210@upi"
                    className="w-full p-2.5 bg-white border border-purple-100 rounded-xl text-slate-900 text-xs font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">UPI Merchant Name*</label>
                  <input
                    type="text"
                    value={formData.paymentMethods.upi.merchantName}
                    onChange={(e) => setFormData({
                      ...formData,
                      paymentMethods: {
                        ...formData.paymentMethods,
                        upi: { ...formData.paymentMethods.upi, merchantName: e.target.value }
                      }
                    })}
                    placeholder="Life Care Medical Store"
                    className="w-full p-2.5 bg-white border border-purple-100 rounded-xl text-slate-900 text-xs font-bold"
                  />
                </div>
              </div>
            </div>

            {/* 3. Card POS Terminal */}
            <div className="bg-purple-50/40 p-5 rounded-2xl border border-purple-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Credit / Debit Card POS Machine</h4>
                    <p className="text-[11px] text-slate-500">Swipe & Dip POS machines (Pine Labs, Paytm, HDFC)</p>
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.paymentMethods.card.enabled}
                    onChange={(e) => setFormData({
                      ...formData,
                      paymentMethods: {
                        ...formData.paymentMethods,
                        card: { ...formData.paymentMethods.card, enabled: e.target.checked }
                      }
                    })}
                    className="w-5 h-5 accent-blue-600 rounded"
                  />
                  <span className="font-bold text-xs text-slate-800">Enabled</span>
                </label>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">POS Terminal Name / Identifier</label>
                <input
                  type="text"
                  value={formData.paymentMethods.card.terminalName}
                  onChange={(e) => setFormData({
                    ...formData,
                    paymentMethods: {
                      ...formData.paymentMethods,
                      card: { ...formData.paymentMethods.card, terminalName: e.target.value }
                    }
                  })}
                  placeholder="Pine Labs POS Counter 1"
                  className="w-full p-2.5 bg-white border border-purple-100 rounded-xl text-slate-900 text-xs font-medium"
                />
              </div>
            </div>

            {/* 4. Online Payment Gateway (Razorpay / Stripe) */}
            <div className="bg-purple-50/40 p-5 rounded-2xl border border-purple-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                    <Globe className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Online Gateway (Razorpay / Stripe)</h4>
                    <p className="text-[11px] text-slate-500">Integration for remote patient invoice payment links</p>
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.paymentMethods.onlineGateway.enabled}
                    onChange={(e) => setFormData({
                      ...formData,
                      paymentMethods: {
                        ...formData.paymentMethods,
                        onlineGateway: { ...formData.paymentMethods.onlineGateway, enabled: e.target.checked }
                      }
                    })}
                    className="w-5 h-5 accent-slate-900 rounded"
                  />
                  <span className="font-bold text-xs text-slate-800">Enabled</span>
                </label>
              </div>

              {formData.paymentMethods.onlineGateway.enabled && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Gateway Provider</label>
                    <select
                      value={formData.paymentMethods.onlineGateway.provider}
                      onChange={(e) => setFormData({
                        ...formData,
                        paymentMethods: {
                          ...formData.paymentMethods,
                          onlineGateway: { ...formData.paymentMethods.onlineGateway, provider: e.target.value }
                        }
                      })}
                      className="w-full p-2.5 bg-white border border-purple-100 rounded-xl text-slate-900 text-xs font-bold"
                    >
                      <option value="Razorpay">Razorpay India</option>
                      <option value="Stripe">Stripe International</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Key ID / Publishable Key</label>
                    <input
                      type="text"
                      value={formData.paymentMethods.onlineGateway.keyId}
                      onChange={(e) => setFormData({
                        ...formData,
                        paymentMethods: {
                          ...formData.paymentMethods,
                          onlineGateway: { ...formData.paymentMethods.onlineGateway, keyId: e.target.value }
                        }
                      })}
                      placeholder="rzp_live_..."
                      className="w-full p-2.5 bg-white border border-purple-100 rounded-xl text-slate-900 text-xs font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Secret Key</label>
                    <input
                      type="password"
                      value={formData.paymentMethods.onlineGateway.secretKey}
                      onChange={(e) => setFormData({
                        ...formData,
                        paymentMethods: {
                          ...formData.paymentMethods,
                          onlineGateway: { ...formData.paymentMethods.onlineGateway, secretKey: e.target.value }
                        }
                      })}
                      placeholder="••••••••••••"
                      className="w-full p-2.5 bg-white border border-purple-100 rounded-xl text-slate-900 text-xs font-mono"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Floating / Sticky Save Action Bar */}
        <div className="pt-2 flex items-center justify-between gap-3">
          {isAdmin && (
            <button
              type="button"
              onClick={async () => {
                try {
                  const res = await api.get('/backup/export');
                  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(res.data, null, 2));
                  const downloadAnchor = document.createElement('a');
                  downloadAnchor.setAttribute("href", dataStr);
                  downloadAnchor.setAttribute("download", `LifeCare_Full_Backup_${new Date().toISOString().slice(0, 10)}.json`);
                  document.body.appendChild(downloadAnchor);
                  downloadAnchor.click();
                  downloadAnchor.remove();
                  showToast('Database backup JSON exported!');
                } catch (err) {
                  showToast('Failed to export backup', 'danger');
                }
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-full text-xs font-bold shadow-md transition flex items-center gap-2 active:scale-95"
            >
              <span>📥 Export Full DB Backup (JSON)</span>
            </button>
          )}

          <button 
            type="submit" 
            disabled={isSaving} 
            className="bg-[#1E1B26] hover:bg-[#2A2636] text-white px-8 py-3.5 rounded-full text-xs font-bold shadow-xl transition flex items-center gap-2 active:scale-95"
          >
            <Save className="w-4 h-4 text-emerald-400" />
            <span>{isSaving ? 'Saving Configurations...' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;
