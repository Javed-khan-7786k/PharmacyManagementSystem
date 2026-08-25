const express = require('express');
const router = express.Router();
const buyerController = require('../controllers/buyerController');
const { verifyToken, requireAdmin } = require('../middleware/auth');

router.get('/', verifyToken, buyerController.getBuyers);
router.post('/', verifyToken, buyerController.createBuyer);
router.get('/:id/history', verifyToken, buyerController.getBuyerHistory);
router.post('/import-excel', verifyToken, buyerController.importBuyers);
router.delete('/:id', verifyToken, requireAdmin, buyerController.deleteBuyer);

module.exports = router;
