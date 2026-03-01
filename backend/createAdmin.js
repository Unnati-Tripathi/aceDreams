const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User'); // Check this path matches your project structure
require('dotenv').config();

const createNewAdmin = async () => {
  try {
    // 1. Connect to your MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to database...");

    const email = 'raj22062005singh@gmail.com';
    const rawPassword = 'Singh1234';

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });
    
    if (existingUser) {
      console.log("User found. Updating to Admin role...");
      existingUser.role = 'admin';
      await existingUser.save();
      console.log(`✅ Success: ${email} is now an Admin!`);
    } else {
      // 3. Create new user if they don't exist
      const hashedPassword = await bcrypt.hash(rawPassword, 10);
      const newAdmin = new User({
        name: "Raj Singh",
        email: email,
        password: hashedPassword,
        role: 'admin'
      });

      await newAdmin.save();
      console.log(`✅ Success: New Admin account created for ${email}`);
    }

    process.exit();
  } catch (err) {
    console.error("❌ Error:", err);
    process.exit(1);
  }
};

createNewAdmin();