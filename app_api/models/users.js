
const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  hash: String,
  salt: String
});

userSchema.methods.setPassword = function(password) {
  this.salt = crypto.randomBytes(16).toString('hex');

  this.hash = crypto.pbkdf2Sync(
    password,
    this.salt,
    100000,
    64,
    'sha512'
  ).toString('hex');
};

userSchema.methods.validPassword = function(password) {
  const hash = crypto.pbkdf2Sync(
    password,
    this.salt,
    100000,
    64,
    'sha512'
  );

  return crypto.timingSafeEqual(
    Buffer.from(this.hash, 'hex'),
    hash
  );
};

userSchema.methods.generateJwt = function() {
  return jwt.sign(
    {
      sub: this._id.toString(),
      email: this.email
    },
    process.env.JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: '1h'
    }
  );
};

mongoose.model('User', userSchema);
