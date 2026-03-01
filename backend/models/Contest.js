const mongoose = require('mongoose');

const ContestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  platform: { type: String, required: true }, // e.g., 'Codeforces', 'LeetCode'
  link: { type: String, required: true },
  date: { type: Date, required: true },
  description: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Contest', ContestSchema);