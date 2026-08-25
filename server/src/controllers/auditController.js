const AuditLog = require('../models/AuditLog');

exports.getAuditLogs = async (req, res) => {
  try {
    const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch audit logs', error: err.message });
  }
};

exports.logAction = async (user, role, action, moduleName, details) => {
  try {
    await AuditLog.create({
      user: user?.name || 'System User',
      role: role || 'admin',
      action,
      module: moduleName,
      details
    });
  } catch (err) {
    console.error('Audit logging failed:', err.message);
  }
};
