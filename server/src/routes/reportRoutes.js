const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { verifyToken, requireAdmin } = require('../middleware/auth');

router.get('/sales', verifyToken, requireAdmin, reportController.getSalesReport);
router.get('/low-stock', verifyToken, requireAdmin, reportController.getLowStockReport);
router.get('/expiry', verifyToken, requireAdmin, reportController.getExpiryReport);

module.exports = router;
