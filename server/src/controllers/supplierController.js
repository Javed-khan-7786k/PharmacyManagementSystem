const Supplier = require('../models/Supplier');

exports.getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find()
      .populate('medicinesSupplied', 'name genericName sku')
      .sort({ name: 1 });
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch suppliers', error: err.message });
  }
};

exports.addSupplier = async (req, res) => {
  try {
    const { name, company, phone, email, medicinesSupplied, outstandingAmount } = req.body;
    if (!name || !company || !phone) {
      return res.status(400).json({ message: 'Supplier Name, Company and Phone are required.' });
    }

    const supplier = new Supplier({
      name,
      company,
      phone,
      email: email || '',
      medicinesSupplied: Array.isArray(medicinesSupplied) ? medicinesSupplied : [],
      outstandingAmount: Number(outstandingAmount) || 0
    });

    await supplier.save();
    res.status(201).json({ message: 'Supplier registered successfully', supplier });
  } catch (err) {
    res.status(500).json({ message: 'Failed to add supplier', error: err.message });
  }
};

exports.updateSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const supplier = await Supplier.findByIdAndUpdate(id, req.body, { new: true });
    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    res.json({ message: 'Supplier details updated', supplier });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update supplier', error: err.message });
  }
};
