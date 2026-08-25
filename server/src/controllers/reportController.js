const Bill = require('../models/Bill');
const Medicine = require('../models/Medicine');

exports.getSalesReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let dateFilter = {};
    if (startDate && endDate) {
      dateFilter = {
        createdAt: {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        }
      };
    }

    const bills = await Bill.find(dateFilter).populate('cashier', 'name role').sort({ createdAt: -1 });

    let totalRevenue = 0;
    let totalItemsSold = 0;
    const paymentModeBreakdown = { cash: 0, upi: 0, card: 0 };

    bills.forEach(bill => {
      totalRevenue += bill.netTotal;
      if (paymentModeBreakdown[bill.paymentMode] !== undefined) {
        paymentModeBreakdown[bill.paymentMode] += bill.netTotal;
      }
      bill.items.forEach(item => {
        totalItemsSold += item.qty;
      });
    });

    res.json({
      summary: {
        totalRevenue: Number(totalRevenue.toFixed(2)),
        totalBills: bills.length,
        totalItemsSold,
        paymentModeBreakdown
      },
      bills
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to generate sales report', error: err.message });
  }
};

exports.getLowStockReport = async (req, res) => {
  try {
    const medicines = await Medicine.find().sort({ quantity: 1 });
    const lowStockItems = medicines.filter(m => m.quantity <= m.lowStockThreshold);
    res.json(lowStockItems);
  } catch (err) {
    res.status(500).json({ message: 'Failed to generate low stock report', error: err.message });
  }
};

exports.getExpiryReport = async (req, res) => {
  try {
    const ninetyDaysFromNow = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
    const expiringMedicines = await Medicine.find({
      expiryDate: { $lte: ninetyDaysFromNow }
    }).sort({ expiryDate: 1 });
    res.json(expiringMedicines);
  } catch (err) {
    res.status(500).json({ message: 'Failed to generate expiry report', error: err.message });
  }
};
