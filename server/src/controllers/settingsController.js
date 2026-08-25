const Settings = require('../models/Settings');
const { logAction } = require('./auditController');

const DEFAULT_SETTINGS = {
  pharmacyName: 'Life Care Medical Store',
  address: 'Lotan Bazar, Siddharthnagar, UP, INDIA',
  phone: '+91 98765 43210',
  email: 'contact@lifecarepharmacy.com',
  gstNo: '09AAAAA0000A1Z5',
  taxRatePercent: 5,
  currencySymbol: '₹',
  thermalHeaderNote: 'Parvej Alam (Store Admin) • Certified Pharmacist',
  thermalFooterNote: 'Thank you for choosing Life Care Medical Store! Get well soon.',
  paymentMethods: {
    cash: { enabled: true, instructions: 'Accept cash payments at counter.' },
    upi: { enabled: true, upiId: 'parvejkhan7786king-2@okicici', merchantName: 'Life Care Medical Store' },
    card: { enabled: true, terminalName: 'Pine Labs POS Terminal' },
    onlineGateway: { enabled: false, provider: 'Razorpay', keyId: '', secretKey: '' }
  }
};

exports.getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create(DEFAULT_SETTINGS);
    } else if (!settings.paymentMethods || !settings.paymentMethods.upi || !settings.paymentMethods.upi.upiId) {
      settings = await Settings.findOneAndUpdate(
        { _id: settings._id },
        { $set: DEFAULT_SETTINGS },
        { new: true }
      );
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch settings', error: err.message });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const updatedSettings = await Settings.findOneAndUpdate(
      {},
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );

    // Socket.io real-time broadcast
    const io = req.app.get('socketio');
    if (io) {
      io.emit('settings_updated', updatedSettings);
    }

    // Audit log action
    await logAction(
      req.user?.name || 'Admin',
      req.user?.role || 'admin',
      'UPDATED_SETTINGS',
      'Settings',
      `Pharmacy store profile & payment settings updated`
    );

    res.json({ message: 'Pharmacy settings updated successfully', settings: updatedSettings });
  } catch (err) {
    console.error('Update Settings Error:', err);
    res.status(500).json({ message: 'Failed to update settings', error: err.message });
  }
};
