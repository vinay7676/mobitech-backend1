import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import Admin from './models/Admin.js';

dotenv.config();

const seedAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const email = 'admin@gmail.com';
  const password = await bcrypt.hash('admin@123', 10);

  const exists = await Admin.findOne({ email });
  if (!exists) {
    await Admin.create({ email, password });
    console.log('✅ Admin created');
  } else {
    console.log('⚠️ Admin already exists');
  }

  mongoose.disconnect();
};

seedAdmin();
