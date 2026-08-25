const Bill = require('../models/Bill');
const Medicine = require('../models/Medicine');
const Buyer = require('../models/Buyer');
const Settings = require('../models/Settings');
const Notification = require('../models/Notification');

const generateInvoiceNo = async () => {
  const count = await Bill.countDocuments();
  const year = new Date().getFullYear();
  return `INV-${year}${1000 + count + 1}`;
};

exports.createBill = async (req, res) => {
  try {
    const { buyer, items, paymentMode } = req.body;

    if (!buyer || !buyer.name || !buyer.phone) {
      return res.status(400).json({ message: 'Buyer Name and Contact Phone are required.' });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Cart cannot be empty.' });
    }

    // Load store settings for tax rate
    const settings = await Settings.findOne() || { taxRatePercent: 5 };
    const taxPercent = settings.taxRatePercent !== undefined ? settings.taxRatePercent : 5;

    // Verify stock availability & decrement medicine quantity
    let subtotal = 0;
    const validatedItems = [];

    for (const item of items) {
      const med = await Medicine.findById(item.medicineId);
      if (!med) {
        return res.status(404).json({ message: `Medicine ${item.name} not found in inventory.` });
      }

      if (med.quantity < item.qty) {
        return res.status(400).json({
          message: `Insufficient stock for ${med.name}. Available: ${med.quantity}, Requested: ${item.qty}`
        });
      }

      // Decrement stock
      med.quantity -= item.qty;
      await med.save();

      // Check low stock trigger
      if (med.quantity <= med.lowStockThreshold) {
        const notif = new Notification({
          title: `Low Stock Alert: ${med.name}`,
          message: `Stock level dropped to ${med.quantity} strips after billing.`,
          type: 'warning'
        });
        await notif.save();
      }

      const itemSubtotal = item.qty * med.price;
      subtotal += itemSubtotal;

      validatedItems.push({
        medicine: med._id,
        name: med.name,
        qty: item.qty,
        price: med.price
      });
    }

    const taxAmount = Number(((subtotal * taxPercent) / 100).toFixed(2));
    const netTotal = Number((subtotal + taxAmount).toFixed(2));
    const invoiceNo = await generateInvoiceNo();

    // Find existing buyer or create auto-linked buyer record
    let buyerRef = null;
    let existingBuyer = await Buyer.findOne({ phone: buyer.phone.trim() });
    if (existingBuyer) {
      buyerRef = existingBuyer._id;
    } else {
      const buyerCount = await Buyer.countDocuments();
      const newBuyer = new Buyer({
        patientCode: `PAT-${1000 + buyerCount + 1}`,
        name: buyer.name.trim(),
        phone: buyer.phone.trim(),
        address: buyer.address ? buyer.address.trim() : '',
        registeredBy: req.user._id
      });
      await newBuyer.save();
      buyerRef = newBuyer._id;
    }

    const bill = new Bill({
      invoiceNo,
      buyer: {
        name: buyer.name.trim(),
        phone: buyer.phone.trim(),
        address: buyer.address ? buyer.address.trim() : ''
      },
      buyerRef,
      items: validatedItems,
      subtotal,
      taxPercent,
      taxAmount,
      netTotal,
      paymentMode: paymentMode || 'cash',
      cashier: req.user._id
    });

    await bill.save();
    await bill.populate('cashier', 'name email role');

    // Socket.io live sync notification
    const io = req.app.get('socketio');
    if (io) {
      io.emit('bill_created', { bill, netTotal });
      io.emit('inventory_updated', { type: 'pos_checkout' });
    }

    res.status(201).json({
      message: 'Payment settled & Invoice generated successfully',
      bill
    });
  } catch (err) {
    console.error('Error creating bill:', err);
    res.status(500).json({ message: 'Failed to generate bill', error: err.message });
  }
};

exports.getBillById = async (req, res) => {
  try {
    const { id } = req.params;
    const bill = await Bill.findById(id).populate('cashier', 'name role');
    if (!bill) {
      return res.status(404).json({ message: 'Invoice bill not found' });
    }
    res.json(bill);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch bill details', error: err.message });
  }
};

exports.getBills = async (req, res) => {
  try {
    const bills = await Bill.find().populate('cashier', 'name role').sort({ createdAt: -1 }).limit(100);
    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch bills list', error: err.message });
  }
};
