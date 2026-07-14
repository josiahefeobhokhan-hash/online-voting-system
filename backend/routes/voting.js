const express = require('express');
const votingController = require('../controllers/votingController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all candidates
router.get('/candidates', votingController.getCandidates);

// Cast a vote
router.post('/vote', authMiddleware, votingController.castVote);

// Get results
router.get('/results', votingController.getResults);

module.exports = router;
