const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/auth');
const { validateBody, loginSchema } = require('../middleware/validate');

router.post('/login', validateBody(loginSchema), authController.login);
router.get('/me', verifyToken, authController.getMe);

module.exports = router;
