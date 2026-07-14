// Middleware to verify user is 18 or older
const ageVerification = (req, res, next) => {
  const { dateOfBirth } = req.body;
  
  if (!dateOfBirth) {
    return res.status(400).json({ message: 'Date of birth is required' });
  }

  const birthDate = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  if (age < 18) {
    return res.status(403).json({ message: 'You must be 18 years or older to register' });
  }

  req.body.age = age;
  next();
};

module.exports = ageVerification;
