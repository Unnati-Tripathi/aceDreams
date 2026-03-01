// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// require('dotenv').config();
// const contestRoutes = require('./routes/contestRoutes');
// const contactRoutes = require('./routes/contactRoutes');
// const blogRoutes = require('./routes/blogRoutes');

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Connect to MongoDB
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("🚀 Connected to MongoDB Successfully"))
//   .catch((err) => console.error("❌ Database connection error:", err));

// // Routes
// app.use('/api/questions', require('./routes/questionRoutes'));
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/contests', contestRoutes);
// app.use('/api/contact', contactRoutes);
// app.use('/api/blogs', blogRoutes);
// // // backend/server.js
// // const contestRoutes = require('./routes/contestRoutes');
// // app.use('/api/contests', contestRoutes);
// // app.use('/api/auth', require('./routes/authRoutes')); // Coming next!

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🛰️ Server running on port ${PORT}`));

















































const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const initializeAdmin = require('./utils/adminInit'); // Import the utility
const contestRoutes = require('./routes/contestRoutes');
const blogRoutes = require('./routes/blogRoutes');


const app = express();
app.use(cors());
app.use(express.json());


// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("🚀 Connected to MongoDB Successfully");
    initializeAdmin(); // Call the secure sync function
  })
  .catch((err) => console.error("❌ Database connection error:", err));

// Routes
app.use('/api/questions', require('./routes/questionRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/contests', contestRoutes);
app.use('/api/blogs', blogRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🛰️ Server running on port ${PORT}`));