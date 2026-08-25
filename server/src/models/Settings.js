const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  pharmacyName: { type: String, default: 'Life Care Medical Store' },
  address: { type: String, default: 'Lotan Bazar, Siddharthnagar, UP, INDIA' },
  phone: { type: String, default: '+91 98765 43210' },
  email: { type: String, default: 'contact@lifecarepharmacy.com' },
  gstNo: { type: String, default: '09AAAAA0000A1Z5' },
  taxRatePercent: { type: Number, default: 5 },
  currencySymbol: { type: String, default: '₹' },
  thermalHeaderNote: { type: String, default: 'Parvej Alam (Store Admin) • Certified Pharmacist' },
  thermalFooterNote: { type: String, default: 'Thank you for choosing Life Care Medical Store! Get well soon.' },

  // Payment Methods Configuration (Admin Controlled)
  paymentMethods: {
    cash: {
      enabled: { type: Boolean, default: true },
      instructions: { type: String, default: 'Accept exact cash at store billing counter.' }
    },
    upi: {
      enabled: { type: Boolean, default: true },
      upiId: { type: String, default: 'parvejkhan7786king-2@okicici' },
      merchantName: { type: String, default: 'Life Care Medical Store' }
    },
    card: {
      enabled: { type: Boolean, default: true },
      terminalName: { type: String, default: 'Pine Labs POS Terminal' }
    },
    onlineGateway: {
      enabled: { type: Boolean, default: false },
      provider: { type: String, default: 'Razorpay' },
      keyId: { type: String, default: '' },
      secretKey: { type: String, default: '' }
    }
  }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
