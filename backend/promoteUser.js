const mongoose = require('mongoose');
const User = require('./models/User'); 
require('dotenv').config();

const promote = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    // Replace with the exact email you used to register
    const user = await User.findOneAndUpdate(
      { email: 'unnatitripathi670@gmail.com' }, 
      { role: 'admin' },
      { new: true }
    );

    if (user) {
      console.log(`✅ Success: ${user.name} is now an Admin!`);
    } else {
      console.log("❌ Error: User not found. Did you register first?");
    }
    process.exit();
  } catch (err) {
    console.error("❌ Database Error:", err);
    process.exit(1);
  }
};

promote();