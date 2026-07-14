const express = require('express');
const authController = require('../controllers/authController');
const ageVerification = require('../middleware/ageVerification');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Register route with age verification
router.post('/register', ageVerification, authController.register);

// Login route
router.post('/login', authController.login);

// Get current user
router.get('/me', authMiddleware, authController.getCurrentUser);

module.exports = router;
