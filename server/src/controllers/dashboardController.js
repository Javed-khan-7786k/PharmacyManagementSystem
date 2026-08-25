const Bill = require('../models/Bill');
const Medicine = require('../models/Medicine');
const Buyer = require('../models/Buyer');
const Notification = require('../models/Notification');
const dayjs = require('dayjs');

exports.getStats = async (req, res) => {
  try {
    const userRole = req.user.role;

    // Start of today
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    // Calculate Today Sales
    const todayBills = await Bill.find({ createdAt: { $gte: startOfToday } });
    const salesToday = todayBills.reduce((acc, bill) => acc + bill.netTotal, 0);

    // Low stock medicines count
    const allMedicines = await Medicine.find();
    const lowStockCount = allMedicines.filter(m => m.quantity <= m.lowStockThreshold).length;

    // Expiring within 90 days count
    const ninetyDays = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
    const expiringCount = allMedicines.filter(m => new Date(m.expiryDate) <= ninetyDays).length;

    // Total All-Time Revenue
    const allBills = await Bill.find();
    const totalRevenue = allBills.reduce((acc, bill) => acc + bill.netTotal, 0);

    // Total Patients
    const totalPatients = await Buyer.countDocuments();

    // Available Medicines
    const availableMedicinesCount = allMedicines.filter(m => m.quantity > 0).length;

    // Generate monthly revenue chart data for last 6 months
    const monthlyData = [];
    for (let i = 5; i >= 0; i--) {
      const monthStart = dayjs().subtract(i, 'month').startOf('month').toDate();
      const monthEnd = dayjs().subtract(i, 'month').endOf('month').toDate();
      const monthLabel = dayjs().subtract(i, 'month').format('MMM YYYY');

      const monthBills = await Bill.find({
        createdAt: { $gte: monthStart, $lte: monthEnd }
      });
      const revenue = monthBills.reduce((acc, b) => acc + b.netTotal, 0);

      monthlyData.push({
        month: monthLabel,
        revenue: Number(revenue.toFixed(2)),
        billsCount: monthBills.length
      });
    }

    const notifications = await Notification.find().sort({ createdAt: -1 }).limit(10);

    res.json({
      role: userRole,
      stats: {
        totalRevenue: Number(totalRevenue.toFixed(2)),
        salesToday: Number(salesToday.toFixed(2)),
        lowStockCount,
        expiringCount,
        totalPatients,
        availableMedicinesCount
      },
      monthlyChart: monthlyData,
      notifications
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch dashboard stats', error: err.message });
  }
};
