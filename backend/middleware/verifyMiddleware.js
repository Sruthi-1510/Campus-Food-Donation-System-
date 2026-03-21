module.exports = (req, res, next) => {
  if (req.user.role === 'volunteer' && req.user.verificationStatus !== 'verified') {
    return res.status(403).json({ message: 'Your account is pending verification' });
  }
  next();
};