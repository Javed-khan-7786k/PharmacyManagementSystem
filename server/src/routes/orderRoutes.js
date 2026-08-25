const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken, requireAdmin } = require('../middleware/auth');

router.get('/', verifyToken, requireAdmin, orderController.getOrders);
router.post('/', verifyToken, requireAdmin, orderController.createOrder);
router.patch('/:id/receive', verifyToken, requireAdmin, orderController.receiveOrder);

module.exports = router;
