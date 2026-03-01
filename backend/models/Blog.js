// const mongoose = require('mongoose');

// const blogSchema = new mongoose.Schema({
//   title: { type: String, required: true, trim: true },
//   slug: { type: String, unique: true }, // For SEO-friendly URLs
//   content: { type: String, required: true },
//   excerpt: { type: String }, // Short summary for the grid view
//   coverImage: { type: String }, // URL to the image
//   category: { type: String, default: 'Mentorship' },
//   author: { type: String, default: 'Raj Singh' },
//   createdAt: { type: Date, default: Date.now }
// });

// // Middleware to generate slug from title before saving
// blogSchema.pre('save', function(next) {
//   if (this.isModified('title')) {
//     this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
//   }
//   next();
// });

// module.exports = mongoose.model('Blog', blogSchema);












































// const mongoose = require('mongoose');

// const blogSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   content: { type: String, required: true },
//   excerpt: { type: String, default: "" },
//   coverImage: { type: String, default: "" },
//   category: { type: String, default: "General" },
//   slug: { type: String, unique: true }, //
//   author: { type: String, default: "Raj Singh" },
//   createdAt: { type: Date, default: Date.now }
// });

// // Logic: Auto-generate slug before saving to avoid 400 errors
// blogSchema.pre('save', function(next) {
//   if (this.isModified('title')) {
//     this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
//   }
//   next();
// });

// module.exports = mongoose.model('Blog', blogSchema);




































const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', blogSchema);