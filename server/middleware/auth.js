const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');
const { findUserById } = require('../models/user');

// Middleware to authenticate JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required. Please provide token in Authorization header as: Bearer <token>'
    });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Token expired. Please login again.'
        });
      }
      return res.status(403).json({
        success: false,
        message: 'Invalid or malformed token'
      });
    }

    // Find user and attach to request
    const user = findUserById(decoded.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Attach user info to request object (without password)
    const { password: _, ...userWithoutPassword } = user;
    req.user = userWithoutPassword;
    req.userId = decoded.userId;
    
    next();
  });
};

module.exports = {
  authenticateToken
};

