const express = require('express');
const router = express.Router();
const medicineController = require('../controllers/medicineController');
const { verifyToken, requireAdmin } = require('../middleware/auth');

router.get('/', verifyToken, medicineController.getMedicines);
router.post('/', verifyToken, medicineController.addMedicine);
router.put('/:id/stock', verifyToken, medicineController.updateStock);
router.put('/:id', verifyToken, medicineController.updateMedicine);
router.delete('/:id', verifyToken, requireAdmin, medicineController.deleteMedicine);

module.exports = router;
