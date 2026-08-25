const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  invoiceNo: { type: String, required: true, unique: true },
  buyer: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, default: '' }
  },
  buyerRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Buyer' },
  items: [{
    medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
    name: { type: String, required: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 }
  }],
  subtotal: { type: Number, required: true },
  taxPercent: { type: Number, required: true, default: 5 },
  taxAmount: { type: Number, required: true, default: 0 },
  netTotal: { type: Number, required: true },
  paymentMode: { type: String, enum: ['cash', 'upi', 'card'], default: 'cash' },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'paid' },
  razorpayOrderId: { type: String, default: '' },
  razorpayPaymentId: { type: String, default: '' },
  cashier: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Bill', billSchema);
