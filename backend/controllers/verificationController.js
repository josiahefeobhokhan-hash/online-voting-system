const User = require('../models/User');

// Verify voter identity
exports.verifyVoter = async (req, res) => {
  try {
    const { userId, nationalId } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Verify national ID matches
    if (user.nationalId !== nationalId) {
      return res.status(400).json({ message: 'Invalid national ID' });
    }

    // Mark user as verified
    user.isVerified = true;
    await user.save();

    res.json({ message: 'Voter verified successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Check verification status
exports.getVerificationStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      isVerified: user.isVerified,
      hasVoted: user.hasVoted,
      age: user.age,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
