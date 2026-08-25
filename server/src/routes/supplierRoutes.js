const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');
const { verifyToken, requireAdmin } = require('../middleware/auth');

router.get('/', verifyToken, requireAdmin, supplierController.getSuppliers);
router.post('/', verifyToken, requireAdmin, supplierController.addSupplier);
router.put('/:id', verifyToken, requireAdmin, supplierController.updateSupplier);

module.exports = router;
