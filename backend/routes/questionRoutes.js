// const express = require('express');
// const router = express.Router();
// const Question = require('../models/Question'); // Your Mongoose model

// // POST: Admin adds a new question
// router.post('/add', async (req, res) => {
//     try {
//         const { title, difficulty, tags, link, description } = req.body;
        
//         const newQuestion = new Question({
//             title,
//             difficulty, // Easy, Medium, Hard
//             tags,       // Array of strings
//             link,
//             description
//         });

//         await newQuestion.save();
//         res.status(201).json({ message: "Question added successfully!", newQuestion });
//     } catch (err) {
//         res.status(500).json({ error: "Failed to add question" });
//     }
// });

// module.exports = router;










































































// const express = require('express');
// const router = express.Router();
// const Question = require('../models/Question');

// // 🟢 GET: Fetch all questions (Required for QuestionBank.jsx)
// router.get('/', async (req, res) => {
//     try {
//         const questions = await Question.find().sort({ createdAt: -1 });
//         res.status(200).json(questions); // Send as an array
//     } catch (err) {
//         res.status(500).json({ error: "Failed to fetch questions" });
//     }
// });

// // 🟢 POST: Admin adds a new question
// router.post('/add', async (req, res) => {
//     try {
//         const { title, difficulty, tags, problemLink, description } = req.body;
        
//         const newQuestion = new Question({
//             title,
//             difficulty, 
//             tags,       
//             problemLink, // ⚠️ Note: Your model uses 'problemLink', ensure this matches req.body
//             description
//         });

//         await newQuestion.save();
//         res.status(201).json({ message: "Question added successfully!", newQuestion });
//     } catch (err) {
//         res.status(500).json({ error: "Failed to add question" });
//     }
// });

// module.exports = router;



















// const express = require('express');
// const router = express.Router();
// const Question = require('../models/Question');

// // 🟢 GET: Fetch all questions
// router.get('/', async (req, res) => {
//     try {
//         const questions = await Question.find().sort({ createdAt: -1 });
//         res.status(200).json(questions);
//     } catch (err) {
//         res.status(500).json({ error: "Failed to fetch questions" });
//     }
// });

// // 🟢 POST: Admin adds a new question
// router.post('/add', async (req, res) => {
//     try {
//         const { title, difficulty, platform, tags, problemLink, description } = req.body;
        
//         const newQuestion = new Question({
//             title,
//             difficulty, 
//             platform, // Added to support platform logos
//             tags,       
//             problemLink,
//             description
//         });

//         await newQuestion.save();
//         res.status(201).json({ message: "Question added successfully!", newQuestion });
//     } catch (err) {
//         res.status(500).json({ error: "Failed to add question" });
//     }
// });

// // 🟡 PUT: Update an existing question by ID
// router.put('/update/:id', async (req, res) => {
//     try {
//         const { title, difficulty, platform, tags, problemLink, description } = req.body;
        
//         const updatedQuestion = await Question.findByIdAndUpdate(
//             req.params.id,
//             { title, difficulty, platform, tags, problemLink, description },
//             { new: true, runValidators: true } // Returns the updated document
//         );

//         if (!updatedQuestion) {
//             return res.status(404).json({ error: "Question not found" });
//         }

//         res.status(200).json({ message: "Question updated!", updatedQuestion });
//     } catch (err) {
//         res.status(500).json({ error: "Failed to update question" });
//     }
// });

// // 🔴 DELETE: Remove a question by ID
// router.delete('/delete/:id', async (req, res) => {
//     try {
//         const deletedQuestion = await Question.findByIdAndDelete(req.params.id);

//         if (!deletedQuestion) {
//             return res.status(404).json({ error: "Question not found" });
//         }

//         res.status(200).json({ message: "Question deleted successfully" });
//     } catch (err) {
//         res.status(500).json({ error: "Failed to delete question" });
//     }
// });

// module.exports = router;
























































const express = require('express');
const router = express.Router();
const Question = require('../models/Question');


// 🟢 GET: Fetch all questions
router.get('/', async (req, res) => {
  try {
    const questions = await Question.find().sort({ createdAt: -1 });
    res.status(200).json(questions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch questions" });
  }
});


// 🟢 POST: Add new question
router.post('/add', async (req, res) => {
  try {
    const { title, difficulty, platform, tags, problemLink, description } = req.body;

    const newQuestion = new Question({
      title,
      difficulty,
      platform,
      tags,
      problemLink,
      description
    });

    await newQuestion.save(); // ✅ pre('save') runs

    res.status(201).json({
      message: "Question added successfully!",
      newQuestion
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add question" });
  }
});


// 🟡 PUT: Update question (SAFE VERSION)
router.put('/update/:id', async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ error: "Question not found" });
    }

    // Update fields manually
    question.title = req.body.title;
    question.difficulty = req.body.difficulty;
    question.platform = req.body.platform;
    // question.tags = req.body.tags;
    question.tags = Array.isArray(req.body.tags) && req.body.tags.length > 0
  ? req.body.tags
  : ['general'];
    question.problemLink = req.body.problemLink;
    question.description = req.body.description;

    await question.save(); // ✅ pre('save') runs here

    res.status(200).json({
      message: "Question updated successfully!",
      updatedQuestion: question
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update question" });
  }
});


// 🔴 DELETE: Remove question
router.delete('/delete/:id', async (req, res) => {
  try {
    const deletedQuestion = await Question.findByIdAndDelete(req.params.id);

    if (!deletedQuestion) {
      return res.status(404).json({ error: "Question not found" });
    }

    res.status(200).json({
      message: "Question deleted successfully"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete question" });
  }
});

module.exports = router;