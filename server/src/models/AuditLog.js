const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  user: { type: String, required: true },
  role: { type: String, required: true },
  action: { type: String, required: true }, // e.g. 'CREATED_BILL', 'UPDATED_STOCK', 'DELETED_BUYER', 'UPDATED_SETTINGS'
  module: { type: String, required: true }, // e.g. 'Billing', 'Inventory', 'Buyers', 'Settings'
  details: { type: String, required: true },
  ipAddress: { type: String, default: '127.0.0.1' }
}, { timestamps: true });

module.exports = mongoose.model('AuditLog', auditLogSchema);
