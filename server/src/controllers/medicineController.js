const Medicine = require('../models/Medicine');
const Notification = require('../models/Notification');

exports.getMedicines = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query = {
        $or: [
          { name: searchRegex },
          { genericName: searchRegex },
          { sku: searchRegex },
          { rackLocation: searchRegex },
          { category: searchRegex }
        ]
      };
    }
    const medicines = await Medicine.find(query).sort({ name: 1 });
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch medicines', error: err.message });
  }
};

exports.addMedicine = async (req, res) => {
  try {
    const { name, genericName, category, rackLocation, sku, batchNumber, quantity, lowStockThreshold, price, expiryDate } = req.body;
    
    if (!name || !genericName || !sku || !batchNumber || price === undefined || !expiryDate) {
      return res.status(400).json({ message: 'Please provide all required medicine fields.' });
    }

    const existingSku = await Medicine.findOne({ sku: sku.toUpperCase() });
    if (existingSku) {
      return res.status(400).json({ message: 'A medicine with this SKU already exists.' });
    }

    const medicine = new Medicine({
      name,
      genericName,
      category: category || 'General Medicine',
      rackLocation: rackLocation || 'Rack A-1',
      sku: sku.toUpperCase(),
      batchNumber: batchNumber.toUpperCase(),
      quantity: Number(quantity) || 0,
      lowStockThreshold: Number(lowStockThreshold) || 15,
      price: Number(price),
      expiryDate: new Date(expiryDate)
    });

    await medicine.save();

    // Socket.io broadcast emit if available
    const io = req.app.get('socketio');
    if (io) {
      io.emit('inventory_updated', { type: 'add', medicine });
    }

    res.status(201).json({ message: 'Medicine added to inventory', medicine });
  } catch (err) {
    res.status(500).json({ message: 'Failed to add medicine', error: err.message });
  }
};

exports.updateStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { additionalQuantity } = req.body;

    const qtyToAdd = Number(additionalQuantity);
    if (isNaN(qtyToAdd)) {
      return res.status(400).json({ message: 'Invalid quantity value.' });
    }

    const medicine = await Medicine.findById(id);
    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    medicine.quantity = Math.max(0, medicine.quantity + qtyToAdd);
    await medicine.save();

    // Check low stock alert notification
    if (medicine.quantity <= medicine.lowStockThreshold) {
      const notif = new Notification({
        title: `Low Stock Alert: ${medicine.name}`,
        message: `Current stock level is ${medicine.quantity} (Below threshold of ${medicine.lowStockThreshold}).`,
        type: 'warning'
      });
      await notif.save();
    }

    const io = req.app.get('socketio');
    if (io) {
      io.emit('inventory_updated', { type: 'stock_update', medicine });
    }

    res.json({ message: 'Stock updated successfully', medicine });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update stock', error: err.message });
  }
};

exports.updateMedicine = async (req, res) => {
  try {
    const { id } = req.params;
    const medicine = await Medicine.findByIdAndUpdate(id, req.body, { new: true });
    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    const io = req.app.get('socketio');
    if (io) {
      io.emit('inventory_updated', { type: 'update', medicine });
    }

    res.json({ message: 'Medicine details updated', medicine });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update medicine', error: err.message });
  }
};

exports.deleteMedicine = async (req, res) => {
  try {
    const { id } = req.params;
    const medicine = await Medicine.findByIdAndDelete(id);
    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    const io = req.app.get('socketio');
    if (io) {
      io.emit('inventory_updated', { type: 'delete', id });
    }

    res.json({ message: 'Medicine removed from inventory' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete medicine', error: err.message });
  }
};
