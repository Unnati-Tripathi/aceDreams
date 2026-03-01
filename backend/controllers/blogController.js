// const Blog = require('../models/Blog');

// // ===============================
// // Create Blog (Admin Only)
// // ===============================
// const createBlog = async (req, res) => {
//   try {
//     const { title, content } = req.body;

//     if (!title || !content) {
//       return res.status(400).json({ message: 'Please fill all fields' });
//     }

//     const blog = await Blog.create({
//       title,
//       content,
//       author: req.user._id,
//     });

//     res.status(201).json(blog);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ===============================
// // Get All Blogs (Public)
// // ===============================
// const getBlogs = async (req, res) => {
//   try {
//     const blogs = await Blog.find()
//       .populate('author', 'name email')
//       .sort({ createdAt: -1 });

//     res.json(blogs);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ===============================
// // Get Single Blog
// // ===============================
// const getBlogById = async (req, res) => {
//   try {
//     const blog = await Blog.findById(req.params.id).populate(
//       'author',
//       'name email'
//     );

//     if (!blog) {
//       return res.status(404).json({ message: 'Blog not found' });
//     }

//     res.json(blog);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ===============================
// // Update Blog (Admin Only)
// // ===============================
// const updateBlog = async (req, res) => {
//   try {
//     const { title, content } = req.body;

//     const blog = await Blog.findById(req.params.id);

//     if (!blog) {
//       return res.status(404).json({ message: 'Blog not found' });
//     }

//     blog.title = title || blog.title;
//     blog.content = content || blog.content;

//     const updatedBlog = await blog.save();

//     res.json(updatedBlog);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ===============================
// // Delete Blog (Admin Only)
// // ===============================
// const deleteBlog = async (req, res) => {
//   try {
//     const blog = await Blog.findById(req.params.id);

//     if (!blog) {
//       return res.status(404).json({ message: 'Blog not found' });
//     }

//     await blog.deleteOne();

//     res.json({ message: 'Blog removed successfully' });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// module.exports = {
//   createBlog,
//   getBlogs,
//   getBlogById,
//   updateBlog,
//   deleteBlog,
// };


















































const Blog = require('../models/Blog');
const mongoose = require('mongoose');

// ===============================
// Create Blog (Admin Only)
// ===============================
const createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Please fill all fields' });
    }

    const blog = await Blog.create({
      title,
      content,
      author: req.user._id,
    });

    // Populate author before sending
    const populatedBlog = await blog.populate('author', 'name email');

    res.status(201).json(populatedBlog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// Get All Blogs (Public)
// ===============================
const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// Get Single Blog
// ===============================
const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;

    // Check valid Mongo ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid blog ID' });
    }

    const blog = await Blog.findById(id)
      .populate('author', 'name email');

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// Update Blog (Admin Only)
// ===============================
const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid blog ID' });
    }

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    blog.title = title ?? blog.title;
    blog.content = content ?? blog.content;

    const updatedBlog = await blog.save();
    await updatedBlog.populate('author', 'name email');

    res.status(200).json(updatedBlog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// Delete Blog (Admin Only)
// ===============================
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid blog ID' });
    }

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    await blog.deleteOne();

    res.status(200).json({ message: 'Blog removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
};