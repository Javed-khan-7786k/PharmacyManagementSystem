const Order = require('../models/Order');
const Medicine = require('../models/Medicine');

const generateOrderId = async () => {
  const count = await Order.countDocuments();
  return `ORD-${3000 + count + 1}`;
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('supplier', 'name company phone')
      .populate('items.medicine', 'name genericName rackLocation')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch purchase orders', error: err.message });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const { supplierId, items, expectedDate } = req.body;

    if (!supplierId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Supplier and order items are required.' });
    }

    let totalAmount = 0;
    const orderItems = items.map(item => {
      const lineTotal = item.qty * item.unitPrice;
      totalAmount += lineTotal;
      return {
        medicine: item.medicineId,
        name: item.name,
        qty: item.qty,
        unitPrice: item.unitPrice
      };
    });

    const orderId = await generateOrderId();
    const order = new Order({
      orderId,
      supplier: supplierId,
      items: orderItems,
      totalAmount,
      status: 'pending',
      expectedDate: expectedDate ? new Date(expectedDate) : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    await order.save();
    await order.populate('supplier', 'name company phone');

    res.status(201).json({ message: 'Purchase order created successfully', order });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create order', error: err.message });
  }
};

exports.receiveOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({ message: 'Purchase order not found' });
    }

    if (order.status === 'received') {
      return res.status(400).json({ message: 'This purchase order has already been marked as received.' });
    }

    // Auto-update inventory stock for each medicine item
    for (const item of order.items) {
      const med = await Medicine.findById(item.medicine);
      if (med) {
        med.quantity += item.qty;
        await med.save();
      }
    }

    order.status = 'received';
    await order.save();

    const io = req.app.get('socketio');
    if (io) {
      io.emit('inventory_updated', { type: 'order_received', orderId: order.orderId });
    }

    res.json({ message: 'Order marked as Received. Inventory stock updated successfully!', order });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update order status', error: err.message });
  }
};
