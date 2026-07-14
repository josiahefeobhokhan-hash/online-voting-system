const express = require('express');
const verificationController = require('../controllers/verificationController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Verify voter
router.post('/verify', authMiddleware, verificationController.verifyVoter);

// Get verification status
router.get('/status', authMiddleware, verificationController.getVerificationStatus);

module.exports = router;
