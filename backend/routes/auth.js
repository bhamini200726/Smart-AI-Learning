// Authentication Routes
// Endpoints: POST /api/auth/signup, /api/auth/login, /api/auth/verify

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/signup', authController.signup);
router.post('/login', authController.login);
router.get('/verify', authController.verifyToken);

module.exports = router;
