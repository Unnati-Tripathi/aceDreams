// const express = require('express');
// const router = express.Router();
// const Contest = require('../models/Contest');

// // GET all contests
// router.get('/', async (req, res) => {
//   try {
//     const contests = await Contest.find().sort({ date: -1 });
//     res.json(contests);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // POST a new contest (Admin only)
// router.post('/add', async (req, res) => {
//   const contest = new Contest(req.body);
//   try {
//     const newContest = await contest.save();
//     res.status(201).json(newContest);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// module.exports = router;










































const express = require('express');
const router = express.Router();
const Contest = require('../models/Contest');
const { protect, admin } = require('../middleware/authMiddleware'); //

// GET all contests
router.get('/', async (req, res) => {
  try {
    const contests = await Contest.find().sort({ date: -1 });
    res.json(contests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new contest (Admin only)
router.post('/add', protect, admin, async (req, res) => { // Added protection
  const contest = new Contest(req.body);
  try {
    const newContest = await contest.save();
    res.status(201).json(newContest);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// FIX: ADD THIS DELETE ROUTE
// @route   DELETE /api/contests/:id
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const contest = await Contest.findById(req.params.id);

    if (!contest) {
      return res.status(404).json({ message: 'Contest not found' });
    }

    await contest.deleteOne();
    res.json({ message: 'Contest removed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;