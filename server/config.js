require('dotenv').config();

module.exports = {
  JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key-change-this-in-production',
  PORT: process.env.PORT || 5000
};

