const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'Buyer', required: true },
  doctorName: { type: String, required: true, trim: true },
  fileUrl: { type: String, default: '' },
  notes: { type: String, default: '' },
  medicines: [{
    medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' },
    name: { type: String, required: true },
    qty: { type: Number, required: true, default: 1 }
  }],
  status: { type: String, enum: ['pending', 'fulfilled'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Prescription', prescriptionSchema);
