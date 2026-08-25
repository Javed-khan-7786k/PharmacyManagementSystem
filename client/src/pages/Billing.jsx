import React, { useState, useEffect } from 'react';
import { 
  Receipt, 
  Search, 
  Pill, 
  Trash2, 
  Plus, 
  Minus, 
  User, 
  Phone, 
  MapPin, 
  CreditCard, 
  QrCode, 
  Banknote,
  Globe,
  CheckCircle2,
  AlertCircle,
  X,
  Printer
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { useSocket } from '../context/SocketContext';
import ThermalReceipt from '../components/ThermalReceipt';
import { payWithRazorpay } from '../utils/razorpayCheckout';
import api from '../utils/api';

const Billing = () => {
  const { settings, fetchSettings } = useSettings();
  const socket = useSocket();

  const [medicines, setMedicines] = useState([]);
  const [buyers, setBuyers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // POS State
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('lifecare_pos_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [buyerInfo, setBuyerInfo] = useState(() => {
    const saved = localStorage.getItem('lifecare_pos_buyer');
    return saved ? JSON.parse(saved) : { name: '', phone: '', address: '' };
  });

  const [paymentMode, setPaymentMode] = useState('cash');
  const [settledBill, setSettledBill] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showUpiQrModal, setShowUpiQrModal] = useState(false);

  const fetchMedicinesAndBuyers = async () => {
    try {
      const [mRes, bRes] = await Promise.all([
        api.get(`/medicines?search=${encodeURIComponent(search)}`),
        api.get('/buyers')
      ]);
      setMedicines(mRes.data);
      setBuyers(bRes.data);
      fetchSettings();
    } catch (err) {
      console.error('Failed to fetch POS catalog:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicinesAndBuyers();
  }, [search]);

  // Save cart to local storage draft
  useEffect(() => {
    localStorage.setItem('lifecare_pos_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('lifecare_pos_buyer', JSON.stringify(buyerInfo));
  }, [buyerInfo]);

  // Socket sync
  useEffect(() => {
    if (!socket) return;
    const handleUpdate = () => {
      fetchMedicinesAndBuyers();
    };
    socket.on('inventory_updated', handleUpdate);
    return () => {
      socket.off('inventory_updated', handleUpdate);
    };
  }, [socket]);

  // Hardware USB Barcode Scanner listener (fast key strokes)
  useEffect(() => {
    let buffer = '';
    let lastKeyTime = Date.now();

    const handleKeyDown = (e) => {
      // Ignore if user is typing in a text field
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        return;
      }

      const currentTime = Date.now();
      if (currentTime - lastKeyTime > 100) {
        buffer = ''; // Reset buffer if typing slow (human typing)
      }
      lastKeyTime = currentTime;

      if (e.key === 'Enter') {
        if (buffer.length >= 3) {
          // Find medicine by SKU or Barcode
          const found = medicines.find(m => m.sku?.toLowerCase() === buffer.toLowerCase() || m.batchNumber?.toLowerCase() === buffer.toLowerCase());
          if (found) {
            addToCart(found);
            showToast(`Barcode Scanned: Added ${found.name} to cart!`);
          } else {
            showToast(`No medicine found for barcode '${buffer}'`, 'warning');
          }
        }
        buffer = '';
      } else if (e.key.length === 1) {
        buffer += e.key;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [medicines, cart]);

  // Cart operations
  const addToCart = (med) => {
    if (med.quantity <= 0) {
      showToast(`${med.name} is currently Out of Stock!`, 'warning');
      return;
    }

    const existingIdx = cart.findIndex(i => i.medicineId === med._id);
    if (existingIdx > -1) {
      const currentQty = cart[existingIdx].qty;
      if (currentQty + 1 > med.quantity) {
        showToast(`Stock limit reached for ${med.name}. Available: ${med.quantity}`, 'warning');
        return;
      }
      const updated = [...cart];
      updated[existingIdx].qty += 1;
      setCart(updated);
    } else {
      setCart([...cart, {
        medicineId: med._id,
        name: med.name,
        genericName: med.genericName,
        price: med.price,
        qty: 1,
        stock: med.quantity,
        rackLocation: med.rackLocation
      }]);
    }
  };

  const updateQty = (index, delta) => {
    const item = cart[index];
    const newQty = item.qty + delta;
    if (newQty <= 0) {
      removeFromCart(index);
      return;
    }
    if (newQty > item.stock) {
      showToast(`Stock limit reached for ${item.name}`, 'warning');
      return;
    }
    const updated = [...cart];
    updated[index].qty = newQty;
    setCart(updated);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, idx) => idx !== index));
  };

  // Buyer lookup handler
  const handleSelectExistingBuyer = (buyerId) => {
    const selected = buyers.find(b => b._id === buyerId);
    if (selected) {
      setBuyerInfo({
        name: selected.name,
        phone: selected.phone,
        address: selected.address || ''
      });
    }
  };

  // Totals Calculation
  const taxRate = settings.taxRatePercent !== undefined ? settings.taxRatePercent : 5;
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const taxAmount = Number(((subtotal * taxRate) / 100).toFixed(2));
  const netTotal = Number((subtotal + taxAmount).toFixed(2));

  // Payment configuration flags
  const pmConfig = settings.paymentMethods || {
    cash: { enabled: true },
    upi: { enabled: true, upiId: 'parvejkhan7786king-2@okicici', merchantName: 'Life Care Medical Store' },
    card: { enabled: true, terminalName: 'Pine Labs POS Terminal' }
  };

  const upiId = settings.paymentMethods?.upi?.upiId || 'parvejkhan7786king-2@okicici';
  const upiMerchant = pmConfig.upi?.merchantName || 'Life Care Medical Store';
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiMerchant)}&am=${netTotal}&cu=INR`)}`;

  // Auto-fallback if active paymentMode gets disabled in Settings
  useEffect(() => {
    if (pmConfig && !pmConfig[paymentMode]?.enabled) {
      if (pmConfig.cash?.enabled) setPaymentMode('cash');
      else if (pmConfig.upi?.enabled) setPaymentMode('upi');
      else if (pmConfig.card?.enabled) setPaymentMode('card');
    }
  }, [settings, paymentMode]);

  // Checkout submission handler
  const handlePayAndGenerateInvoice = async () => {
    if (!buyerInfo.name.trim() || !buyerInfo.phone.trim()) {
      showToast('Buyer Name and Contact Phone are required for billing.', 'danger');
      return;
    }

    if (cart.length === 0) {
      showToast('Cart is empty. Click any medicine card to add items.', 'warning');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        buyer: buyerInfo,
        items: cart.map(i => ({
          medicineId: i.medicineId,
          name: i.name,
          qty: i.qty,
          price: i.price
        })),
        paymentMode,
        paymentStatus: paymentMode === 'cash' ? 'paid' : 'pending'
      };

      const res = await api.post('/bills', payload);
      const createdBill = res.data.bill;

      if (paymentMode === 'cash') {
        // Cash payment settled immediately
        setSettledBill(createdBill);
        showToast(`Cash Payment Settled! Invoice ${createdBill.invoiceNo} created.`);
        clearPosCart();
      } else {
        // Razorpay Online Checkout (UPI / Card)
        showToast(`Opening Razorpay Checkout for ${paymentMode.toUpperCase()} payment...`);
        await payWithRazorpay({
          amount: netTotal,
          billId: createdBill._id,
          paymentMode,
          buyer: buyerInfo,
          onSuccess: (paymentId) => {
            setSettledBill({ ...createdBill, paymentStatus: 'paid', razorpayPaymentId: paymentId });
            showToast(`Razorpay Payment Received (${paymentId})! Invoice Settled.`);
            clearPosCart();
          },
          onFailure: (msg) => {
            showToast(`Payment canceled/failed: ${msg}`, 'warning');
            setIsSubmitting(false);
          }
        });
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to process POS bill payment', 'danger');
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearPosCart = () => {
    setCart([]);
    setBuyerInfo({ name: '', phone: '', address: '' });
    localStorage.removeItem('lifecare_pos_cart');
    localStorage.removeItem('lifecare_pos_buyer');
    fetchMedicinesAndBuyers();
  };

  const currency = settings.currencySymbol || '₹';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
            Point of Sale (POS) & Billing System
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Collect buyer info, scan USB barcodes, process Cash & Razorpay (UPI / Card) payments.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-purple-50 text-purple-900 px-3.5 py-1.5 rounded-full border border-purple-200 text-xs font-bold shadow-xs">
          <span>⚡ USB Barcode Scanner Ready</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left/Center Panel (7 cols): Medicine Catalog & Search */}
        <div className="lg:col-span-7 space-y-4">
          {/* Medicine Search Input */}
          <div className="bg-white rounded-3xl p-4 border border-purple-100 shadow-xs flex items-center gap-3">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search medicines by name, generic name, SKU, or rack location..."
              className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none placeholder:text-slate-400"
            />
          </div>

          {/* Medicine Grid Cards (2 columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
            {medicines.length === 0 ? (
              <div className="col-span-2 bg-white p-8 rounded-3xl border border-purple-100 text-center text-slate-400 text-sm">
                No medicines matching query.
              </div>
            ) : (
              medicines.map((med) => {
                const isOut = med.quantity === 0;
                const isLow = med.quantity <= med.lowStockThreshold && !isOut;

                return (
                  <div
                    key={med._id}
                    onClick={() => !isOut && addToCart(med)}
                    className={`bg-white rounded-3xl p-4 border transition duration-200 flex flex-col justify-between cursor-pointer select-none group shadow-xs ${
                      isOut 
                        ? 'opacity-60 bg-slate-50 border-slate-200 cursor-not-allowed' 
                        : 'hover:border-purple-300 hover:shadow-md border-purple-100'
                    }`}
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-xs">
                          <Pill className="w-4 h-4" />
                        </div>

                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                          isOut 
                            ? 'bg-red-50 text-red-700 border-red-200' 
                            : isLow 
                            ? 'bg-amber-50 text-amber-800 border-amber-200' 
                            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        }`}>
                          {med.quantity} in stock
                        </span>
                      </div>

                      {/* Medicine Info */}
                      <h4 className="font-serif font-bold text-slate-900 text-sm leading-snug group-hover:text-purple-900 transition">
                        {med.name}
                      </h4>
                      <p className="text-xs text-slate-500 italic mt-0.5">{med.genericName}</p>
                    </div>

                    {/* Bottom rack & price */}
                    <div className="flex items-end justify-between pt-3 mt-3 border-t border-purple-50">
                      <span className="text-[11px] font-semibold text-slate-400">
                        📍 {med.rackLocation}
                      </span>
                      <span className="font-black text-emerald-700 text-base font-mono">
                        {currency}{med.price?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Panel (5 cols): Buyer Info + Cart + Payment */}
        <div className="lg:col-span-5 space-y-4">
          {/* Buyer Information Card */}
          <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-purple-50 pb-3">
              <h3 className="font-serif font-bold text-slate-900 text-base flex items-center gap-2">
                <User className="w-4 h-4 text-purple-700" />
                <span>Buyer Information</span>
              </h3>
              
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearPosCart}
                  className="text-[11px] font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-full px-2.5 py-1 transition"
                  title="Clear Buyer Fields and Cart"
                >
                  Reset / New Sale
                </button>
                <select
                  onChange={(e) => handleSelectExistingBuyer(e.target.value)}
                  className="text-xs bg-purple-50 border border-purple-100 rounded-full px-3 py-1 font-bold text-slate-700 focus:outline-none"
                >
                  <option value="">+ Walk-in Buyer</option>
                  {buyers.map(b => (
                    <option key={b._id} value={b._id}>{b.name} ({b.phone})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Buyer Name*</label>
                  <input
                    type="text"
                    required
                    value={buyerInfo.name}
                    onChange={(e) => setBuyerInfo({ ...buyerInfo, name: e.target.value })}
                    placeholder="Ramesh Kumar"
                    className="w-full p-2.5 bg-slate-50 border border-purple-100 rounded-2xl font-semibold text-slate-900 focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Contact No.*</label>
                  <input
                    type="text"
                    required
                    value={buyerInfo.phone}
                    onChange={(e) => setBuyerInfo({ ...buyerInfo, phone: e.target.value })}
                    placeholder="9876543210"
                    className="w-full p-2.5 bg-slate-50 border border-purple-100 rounded-2xl font-semibold text-slate-900 focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Address (Optional)</label>
                <input
                  type="text"
                  value={buyerInfo.address}
                  onChange={(e) => setBuyerInfo({ ...buyerInfo, address: e.target.value })}
                  placeholder="Lotan Bazar, Siddharthnagar"
                  className="w-full p-2.5 bg-slate-50 border border-purple-100 rounded-2xl font-medium text-slate-900 focus:ring-2 focus:ring-purple-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Cart Items Card */}
          <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-purple-50 pb-3">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-emerald-600" />
                <h3 className="font-serif font-bold text-slate-900 text-base">Cart Items</h3>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-extrabold">
                {cart.length} Items
              </span>
            </div>

            {/* Cart List */}
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1 divide-y divide-slate-100">
              {cart.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs font-medium">
                  Click any medicine card to add items to cart.
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="pt-2 flex items-center justify-between gap-3 text-xs">
                    <div className="flex-1">
                      <h5 className="font-bold text-slate-900">{item.name}</h5>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {currency}{item.price} × {item.qty} = <strong>{currency}{(item.price * item.qty).toFixed(2)}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center border border-slate-200 rounded-full bg-slate-50">
                        <button
                          onClick={() => updateQty(idx, -1)}
                          className="px-2 py-1 text-slate-600 hover:text-slate-900 font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 font-mono font-bold text-slate-900">{item.qty}</span>
                        <button
                          onClick={() => updateQty(idx, 1)}
                          className="px-2 py-1 text-slate-600 hover:text-slate-900 font-bold"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(idx)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="border-t border-slate-200 pt-3 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal:</span>
                <span className="font-mono">{currency}{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>GST / Tax ({taxRate}%):</span>
                <span className="font-mono">{currency}{taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center font-bold text-base pt-2 text-slate-900 border-t border-slate-200">
                <span className="font-serif">Net Payable Amount:</span>
                <span className="font-mono font-black text-2xl text-emerald-700">{currency}{netTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Mode Toggles (Admin Configured Enabled Modes) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Select Payment Method
                </label>
                {paymentMode === 'upi' && (
                  <button
                    type="button"
                    onClick={() => setShowUpiQrModal(true)}
                    className="text-[11px] font-bold text-purple-700 hover:underline flex items-center gap-1"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Show UPI QR</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={!pmConfig.cash?.enabled}
                  onClick={() => {
                    if (pmConfig.cash?.enabled) setPaymentMode('cash');
                    else showToast('Cash payment mode is disabled in Store Settings', 'warning');
                  }}
                  className={`py-2 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition border ${
                    !pmConfig.cash?.enabled
                      ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-50'
                      : paymentMode === 'cash'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                  title={!pmConfig.cash?.enabled ? 'Disabled in Settings' : 'Pay via Cash'}
                >
                  <Banknote className="w-3.5 h-3.5" />
                  <span>Cash {!pmConfig.cash?.enabled && '(Off)'}</span>
                </button>

                <button
                  type="button"
                  disabled={!pmConfig.upi?.enabled}
                  onClick={() => { 
                    if (pmConfig.upi?.enabled) {
                      setPaymentMode('upi'); 
                      setShowUpiQrModal(true); 
                    } else {
                      showToast('UPI payment mode is disabled in Store Settings', 'warning');
                    }
                  }}
                  className={`py-2 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition border ${
                    !pmConfig.upi?.enabled
                      ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-50'
                      : paymentMode === 'upi'
                      ? 'bg-purple-700 text-white border-purple-700 shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                  title={!pmConfig.upi?.enabled ? 'Disabled in Settings' : 'Pay via UPI / QR'}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>UPI {!pmConfig.upi?.enabled && '(Off)'}</span>
                </button>

                <button
                  type="button"
                  disabled={!pmConfig.card?.enabled}
                  onClick={() => {
                    if (pmConfig.card?.enabled) setPaymentMode('card');
                    else showToast('Card POS payment mode is disabled in Store Settings', 'warning');
                  }}
                  className={`py-2 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition border ${
                    !pmConfig.card?.enabled
                      ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-50'
                      : paymentMode === 'card'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                  title={!pmConfig.card?.enabled ? 'Disabled in Settings' : 'Pay via Card POS'}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Card {!pmConfig.card?.enabled && '(Off)'}</span>
                </button>
              </div>

              {/* Dynamic Payment Mode Info */}
              <div className="mt-2 p-2.5 rounded-2xl bg-purple-50/50 border border-purple-100 text-[11px] text-slate-600 font-medium">
                {paymentMode === 'cash' && <span>💵 Offline Cash payment at counter.</span>}
                {paymentMode === 'upi' && <span>📱 Razorpay / UPI App: <strong className="font-mono text-purple-900 font-bold">{upiId}</strong></span>}
                {paymentMode === 'card' && <span>💳 Razorpay Popup / Card POS machine payment</span>}
              </div>
            </div>

            {/* Pay Button */}
            <button
              onClick={handlePayAndGenerateInvoice}
              disabled={isSubmitting || cart.length === 0}
              className={`w-full py-4 rounded-full font-bold text-sm shadow-xl transition-all duration-200 flex items-center justify-center gap-2 ${
                isSubmitting || cart.length === 0
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  : 'bg-[#1E1B26] hover:bg-[#2A2636] text-white shadow-purple-950/10 active:scale-[0.98]'
              }`}
            >
              <span>{isSubmitting ? 'Processing Payment...' : `Pay & Generate Invoice (${currency}${netTotal.toFixed(2)})`}</span>
            </button>
          </div>
        </div>
      </div>

      {/* UPI Instant QR Code Modal */}
      {showUpiQrModal && (
        <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-purple-100 text-center space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-purple-100">
              <h3 className="font-serif font-bold text-slate-900 text-base">Scan & Pay via UPI</h3>
              <button onClick={() => setShowUpiQrModal(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1">
              <div className="font-bold text-slate-900 text-sm">{upiMerchant}</div>
              <div className="font-mono text-xs text-purple-700 font-bold">{upiId}</div>
            </div>

            <div className="p-4 bg-purple-50 rounded-2xl inline-block border border-purple-200">
              <img 
                src={qrCodeUrl} 
                alt="UPI Payment QR Code" 
                className="w-48 h-48 mx-auto rounded-xl shadow-xs"
              />
            </div>

            <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 font-mono">
              <div className="text-[10px] uppercase font-bold text-emerald-800">Net Payable Amount</div>
              <div className="text-2xl font-black text-emerald-700">{currency}{netTotal.toFixed(2)}</div>
            </div>

            <button
              onClick={() => setShowUpiQrModal(false)}
              className="w-full py-3 rounded-full bg-[#1E1B26] text-white font-bold text-xs hover:bg-[#2A2636] transition shadow-md"
            >
              Done / Return to POS
            </button>
          </div>
        </div>
      )}

      {/* Printable Thermal Receipt Modal */}
      {settledBill && (
        <ThermalReceipt
          bill={settledBill}
          onClose={() => {
            setSettledBill(null);
            clearPosCart();
          }}
        />
      )}
    </div>
  );
};

export default Billing;
