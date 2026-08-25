const mongoose = require('mongoose');

const buyerSchema = new mongoose.Schema({
  patientCode: { type: String, unique: true, required: true },
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  email: { type: String, trim: true, default: '' },
  address: { type: String, trim: true, default: '' },
  medicalHistory: { type: String, default: 'No chronic condition noted' },
  allergies: { type: String, default: 'No Allergies' },
  registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Buyer', buyerSchema);
