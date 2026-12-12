const mongoose = require('mongoose');
require('../models/users');
const User = mongoose.model('User');

// Log in an existing administrator
const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !email.trim() ||
    !password
  ) {
    return res.status(400).json({
      message: 'Email and password are required'
    });
  }

  try {
    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (
      !user ||
      !user.hash ||
      !user.salt ||
      !user.validPassword(password)
    ) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    return res.status(200).json({
      token: user.generateJwt()
    });

  } catch (err) {
    console.error('Login error:', err);

    return res.status(500).json({
      message: 'Unable to process login'
    });
  }
};

module.exports = { login };
