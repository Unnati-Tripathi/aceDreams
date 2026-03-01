
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  difficulty: { type: String, enum: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'], default: 'Bronze' },
  platform: {
    type: String,
    required: true,
    enum: ['LC', 'GFG', 'Codeforces', 'CodeChef', 'AtCoder', 'CodingNinjas', 'HackerRank', 'HackerEarth']
  }, 
  tags: {
    type: [String],
    default: ['general'],
    validate: [v => v.length > 0, 'Provide at least one tag']
  },
  problemLink: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now }
});

questionSchema.pre('save', function () {
  if (this.tags) {
    this.tags = this.tags
      .map(tag => tag.trim().toLowerCase())
      .filter(tag => tag !== "");

    if (this.tags.length === 0) {
      this.tags = ['general'];
    }
  }
});

module.exports = mongoose.model('Question', questionSchema);



































































// const mongoose = require('mongoose');

// const questionSchema = new mongoose.Schema({
//   title: { type: String, required: true, trim: true },
//   // FIX: Updated enum to use Bronze, Silver, Gold, Platinum, Diamond
//   difficulty: { 
//     type: String, 
//     enum: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'], 
//     default: 'Bronze' 
//   },
//   platform: {
//     type: String,
//     required: true,
//     enum: ['LC', 'GFG', 'Codeforces', 'CodeChef', 'AtCoder', 'CodingNinjas', 'HackerRank', 'HackerEarth']
//   }, 
//   tags: {
//     type: [String],
//     default: ['general'],
//     validate: [v => v.length > 0, 'Provide at least one tag']
//   },
//   problemLink: { type: String, required: true, trim: true },
//   description: { type: String, trim: true },
//   createdAt: { type: Date, default: Date.now }
// });

// questionSchema.pre('save', function (next) { // Added next for best practice
//   if (this.tags) {
//     this.tags = this.tags
//       .map(tag => tag.trim().toLowerCase())
//       .filter(tag => tag !== "");

//     if (this.tags.length === 0) {
//       this.tags = ['general'];
//     }
//   }
//   next();
// });

// module.exports = mongoose.model('Question', questionSchema);