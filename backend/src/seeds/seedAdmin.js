const dotenv = require('dotenv');

dotenv.config();

const connectDatabase = require('../config/db');
const User = require('../models/User');

const seedAdmin = async () => {
  try {
    await connectDatabase();

    const email = 'admin@example.com';
    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log('Admin user already exists: admin@example.com / admin123');
      process.exit(0);
    }

    await User.create({
      name: 'Admin User',
      email,
      password: 'admin123',
      role: 'admin',
    });

    console.log('Admin user created: admin@example.com / admin123');
    process.exit(0);
  } catch (error) {
    console.error(`Failed to seed admin: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();
