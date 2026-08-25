import React from 'react';
import { Printer, X, CheckCircle, Share2 } from 'lucide-react';
import dayjs from 'dayjs';
import { useSettings } from '../context/SettingsContext';

const ThermalReceipt = ({ bill, onClose }) => {
  const { settings } = useSettings();

  if (!bill) return null;

  const handlePrint = () => {
    window.print();
  };

  const currency = settings.currencySymbol || '₹';

  const cleanPhone = bill.buyer?.phone?.replace(/\D/g, '') || '';
  const waMessage = encodeURIComponent(
    `🏥 *${settings.pharmacyName || 'Life Care Medical Store'}*\n` +
    `📄 *Invoice No:* ${bill.invoiceNo}\n` +
    `👤 *Buyer:* ${bill.buyer?.name || 'Walk-in Buyer'}\n` +
    `💰 *Net Paid:* ${currency}${bill.netTotal?.toFixed(2)} (${bill.paymentMode?.toUpperCase()})\n` +
    `📅 *Date:* ${dayjs(bill.createdAt).format('DD/MM/YYYY h:mm a')}\n\n` +
    `Thank you for visiting us! Get well soon.`
  );
  const waUrl = `https://wa.me/91${cleanPhone}?text=${waMessage}`;

  return (
    <div className="fixed inset-0 bg-[#1E1B26]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-purple-100 animate-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-purple-100 mb-4">
          <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-base">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <span>Payment Settled</span>
          </div>
          <div className="flex items-center gap-2">
            {cleanPhone && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm transition active:scale-95"
                title="Send Invoice to WhatsApp"
              >
                <Share2 className="w-3 h-3" />
                <span>WhatsApp</span>
              </a>
            )}
            <button
              onClick={handlePrint}
              className="bg-[#1E1B26] hover:bg-[#2A2636] text-white px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md transition active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Thermal Receipt Printable Container */}
        <div id="thermal-receipt" className="bg-slate-50 p-5 rounded-2xl border border-slate-200 font-mono text-xs text-slate-800 space-y-3">
          {/* Pharmacy Header */}
          <div className="text-center space-y-1">
            <h2 className="font-extrabold text-sm uppercase tracking-wider text-black">
              {settings.pharmacyName || 'LIFE CARE MEDICAL STORE'}
            </h2>
            <p className="text-[10px] text-slate-600 leading-tight">
              {settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA'}
            </p>
            <p className="text-[10px] text-slate-600">
              Ph: {settings.phone || '+91 98765 43210'} | GSTIN: {settings.gstNo || '09AAAAA0000A1Z5'}
            </p>
          </div>

          <div className="border-t border-b border-dashed border-slate-400 py-2 space-y-1">
            <div className="flex justify-between font-bold">
              <span>Invoice No:</span>
              <span>{bill.invoiceNo}</span>
            </div>
            <div className="flex justify-between">
              <span>Date/Time:</span>
              <span>{dayjs(bill.createdAt).format('DD/M/YYYY • h:mm a')}</span>
            </div>
            <div className="flex justify-between">
              <span>Buyer:</span>
              <span className="font-semibold">{bill.buyer?.name || 'Walk-in Buyer'}</span>
            </div>
            <div className="flex justify-between">
              <span>Contact:</span>
              <span>{bill.buyer?.phone || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment Mode:</span>
              <span className="uppercase font-bold text-emerald-700">{bill.paymentMode}</span>
            </div>
            <div className="flex justify-between">
              <span>Cashier:</span>
              <span>{bill.cashier?.name || 'Admin'}</span>
            </div>
          </div>

          {/* Itemized Table */}
          <table className="w-full text-left text-[11px] border-collapse">
            <thead>
              <tr className="border-b border-slate-400 text-slate-700 font-bold">
                <th className="py-1">ITEM</th>
                <th className="py-1 text-center">QTY</th>
                <th className="py-1 text-right">PRICE</th>
                <th className="py-1 text-right">TOTAL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {bill.items?.map((item, idx) => (
                <tr key={idx} className="py-1">
                  <td className="py-1 font-medium pr-1 max-w-[120px] truncate">{item.name}</td>
                  <td className="py-1 text-center font-bold">{item.qty}</td>
                  <td className="py-1 text-right">{currency}{item.price}</td>
                  <td className="py-1 text-right font-bold">{currency}{(item.qty * item.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Summary Totals */}
          <div className="border-t border-dashed border-slate-400 pt-2 space-y-1 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal:</span>
              <span>{currency}{bill.subtotal?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>GST / Tax ({bill.taxPercent || 5}%):</span>
              <span>{currency}{bill.taxAmount?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-extrabold text-sm border-t border-black pt-1.5 text-black">
              <span>NET TOTAL PAID:</span>
              <span>{currency}{bill.netTotal?.toFixed(2)}</span>
            </div>
          </div>

          {/* Footer Thank You Message */}
          <div className="text-center pt-3 border-t border-dashed border-slate-400 text-[10px] text-slate-600 space-y-0.5">
            <p className="font-bold text-slate-800">{settings.thermalFooterNote || 'Thank you for visiting Life Care Medical Store!'}</p>
            <p>Get well soon! Please retain this bill for returns.</p>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="w-full bg-[#1E1B26] text-white font-bold py-3 rounded-full hover:bg-[#2A2636] transition text-xs shadow-md"
          >
            Close Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThermalReceipt;
