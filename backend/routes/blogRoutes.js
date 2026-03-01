// const express = require('express');
// const router = express.Router();
// const Blog = require('../models/Blog'); // FIX: Ensure this points to Blog.js, not User.js
// const { protect } = require('../middleware/authMiddleware'); // FIX: Import protect middleware

// // @route   POST /api/blogs/add
// // @desc    Create a new blog post
// // @access  Private/Admin
// router.post('/add', protect, async (req, res) => {
//   try {
//     // 1. Create the blog object with the author's name from the token
//     const blog = new Blog({
//       title: req.body.title,
//       content: req.body.content,
//       excerpt: req.body.excerpt,
//       coverImage: req.body.coverImage,
//       category: req.body.category,
//       author: req.user.name // Automatically set from protect middleware
//     });

//     // 2. Save to database
//     const savedBlog = await blog.save();
//     res.status(201).json(savedBlog);

//   } catch (err) {
//     // This catches 400 errors (validation failures)
//     res.status(400).json({ 
//       message: "Validation Failed", 
//       error: err.message 
//     });
//   }
// });

// module.exports = router;
















































// const express = require('express');
// const router = express.Router();
// const Blog = require('../models/Blog'); // FIX: Ensure this points to Blog.js, not User.js
// const { protect } = require('../middleware/authMiddleware'); // FIX: Import protect middleware


// router.post('/add', protect, async (req, res) => {
//   try {
//     const blog = new Blog({
//       title: req.body.title,
//       content: req.body.content,
//       excerpt: req.body.excerpt,
//       coverImage: req.body.coverImage,
//       category: req.body.category,
//       author: req.user._id // Correct
//     });

//     const savedBlog = await blog.save();
//     res.status(201).json(savedBlog);

//   } catch (err) {
//     console.error("Blog Creation Error:", err);
//     res.status(400).json({ 
//       message: "Validation Failed", 
//       error: err.message 
//     });
//   }
// });



// module.exports = router;



























// const express = require('express');
// const router = express.Router();

// const {
//   createBlog,
//   getBlogs,
//   getBlogById,
//   updateBlog,
//   deleteBlog,
// } = require('../controllers/blogController');

// const { protect, admin } = require('../middleware/authMiddleware');

// // Public Routes
// router.get('/', getBlogs);
// router.get('/:id', getBlogById);

// // Admin Routes
// router.post('/', protect, admin, createBlog);
// router.put('/:id', protect, admin, updateBlog);
// router.delete('/:id', protect, admin, deleteBlog);

// module.exports = router;

































































const express = require('express');
const router = express.Router();

const {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} = require('../controllers/blogController');

const { protect, admin } = require('../middleware/authMiddleware');

// ===============================
// Public Routes
// ===============================
router.route('/')
  .get(getBlogs)
  .post(protect, admin, createBlog);

router.route('/:id')
  .get(getBlogById)
  .put(protect, admin, updateBlog)
  .delete(protect, admin, deleteBlog);

module.exports = router;