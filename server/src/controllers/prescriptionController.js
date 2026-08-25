const Prescription = require('../models/Prescription');
const Buyer = require('../models/Buyer');

exports.getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate('buyer', 'patientCode name phone address')
      .populate('medicines.medicine', 'name genericName price quantity')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch prescriptions', error: err.message });
  }
};

exports.createPrescription = async (req, res) => {
  try {
    const { buyerId, doctorName, notes, medicines } = req.body;
    let fileUrl = '';
    if (req.file) {
      fileUrl = `/uploads/${req.file.filename}`;
    }

    if (!buyerId || !doctorName) {
      return res.status(400).json({ message: 'Buyer selection and Doctor Name are required.' });
    }

    let parsedMedicines = [];
    if (typeof medicines === 'string') {
      try {
        parsedMedicines = JSON.parse(medicines);
      } catch (e) {
        parsedMedicines = [];
      }
    } else if (Array.isArray(medicines)) {
      parsedMedicines = medicines;
    }

    const prescription = new Prescription({
      buyer: buyerId,
      doctorName,
      fileUrl,
      notes: notes || '',
      medicines: parsedMedicines,
      status: 'pending'
    });

    await prescription.save();
    await prescription.populate('buyer', 'patientCode name phone address');

    res.status(201).json({ message: 'Prescription added successfully', prescription });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create prescription', error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const prescription = await Prescription.findByIdAndUpdate(id, { status }, { new: true });
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    res.json({ message: 'Prescription status updated', prescription });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update prescription status', error: err.message });
  }
};
