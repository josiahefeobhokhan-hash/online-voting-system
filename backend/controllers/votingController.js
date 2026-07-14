const Vote = require('../models/Vote');
const User = require('../models/User');
const Candidate = require('../models/Candidate');

// Get all candidates
exports.getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Cast a vote
exports.castVote = async (req, res) => {
  try {
    const { candidateId } = req.body;
    const userId = req.user.userId;

    // Check if user has already voted
    const user = await User.findById(userId);
    if (user.hasVoted) {
      return res.status(400).json({ message: 'You have already voted' });
    }

    // Verify user is verified
    if (!user.isVerified) {
      return res.status(403).json({ message: 'Your account is not verified yet' });
    }

    // Get candidate
    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    // Record vote
    const vote = new Vote({
      voterId: userId,
      candidateId: candidate._id,
      candidateName: candidate.name,
    });

    await vote.save();

    // Update candidate vote count
    candidate.voteCount += 1;
    await candidate.save();

    // Update user as voted
    user.hasVoted = true;
    user.votedAt = new Date();
    await user.save();

    res.json({ message: 'Vote cast successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get voting results (admin)
exports.getResults = async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ voteCount: -1 });
    const totalVotes = await Vote.countDocuments();

    res.json({
      totalVotes,
      candidates: candidates.map((candidate) => ({
        name: candidate.name,
        party: candidate.party,
        voteCount: candidate.voteCount,
        percentage: ((candidate.voteCount / totalVotes) * 100).toFixed(2),
      })),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
