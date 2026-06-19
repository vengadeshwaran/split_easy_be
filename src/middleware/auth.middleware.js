const jwt = require('jsonwebtoken');
const BlacklistedToken = require('../models/blacklisted_token.model');

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: No token provided', status: false });
  }

  const token = authHeader.split(' ')[1];

  try {
    // 1. Verify signature and expiry
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 2. Check if this token was explicitly invalidated via logout
    const blacklisted = await BlacklistedToken.findOne({ where: { token } });
    if (blacklisted) {
      return res.status(401).json({
        message: 'Session expired. Please login again.',
        status: false,
      });
    }

    req.userId = decoded.id;
    next();
  } catch {
    return res.status(401).json({ message: 'Unauthorized: Invalid or expired token', status: false });
  }
};

module.exports = { verifyToken };
