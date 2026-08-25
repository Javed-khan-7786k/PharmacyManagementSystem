const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const prescriptionController = require('../controllers/prescriptionController');
const { verifyToken } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, `rx_${Date.now()}${path.extname(file.originalname)}`);
  }
});
const upload = multer({ storage });

router.get('/', verifyToken, prescriptionController.getPrescriptions);
router.post('/', verifyToken, upload.single('file'), prescriptionController.createPrescription);
router.patch('/:id/status', verifyToken, prescriptionController.updateStatus);

module.exports = router;
