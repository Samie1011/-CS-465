require('dotenv').config();

const mongoose = require('./app_api/models/db');
const User = mongoose.model('User');

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD are required.');
  }

  try {
    await mongoose.connection.asPromise();

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        name: 'Travlr Administrator',
        email
      });
    }

    user.setPassword(password);
    await user.save();

    console.log(`Administrator account ready: ${email}`);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin().catch(error => {
  console.error('Administrator setup failed:', error.message);
  process.exitCode = 1;
});
