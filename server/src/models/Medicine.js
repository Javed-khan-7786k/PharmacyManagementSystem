const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  genericName: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true, default: 'General Medicine' },
  rackLocation: { type: String, required: true, trim: true, default: 'Rack A-1' },
  sku: { type: String, required: true, unique: true, uppercase: true },
  batchNumber: { type: String, required: true, uppercase: true },
  quantity: { type: Number, required: true, min: 0, default: 0 },
  lowStockThreshold: { type: Number, required: true, default: 15 },
  price: { type: Number, required: true, min: 0 },
  expiryDate: { type: Date, required: true }
}, { timestamps: true });

medicineSchema.virtual('stockStatus').get(function() {
  if (this.quantity === 0) return 'Out of Stock';
  if (this.quantity <= this.lowStockThreshold) return 'Low Stock';
  return 'In Stock';
});

medicineSchema.set('toJSON', { virtuals: true });
medicineSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Medicine', medicineSchema);
