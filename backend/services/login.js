const express = require('express');
const connectDB = require('../db');

const router = express.Router();

router.post('/', async (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ success: false, message: "Missing credentials" });
  }

  try {
    const db = await connectDB();
    const user = await db.collection('users').findOne({ name, password });

    if (user) {
      return res.json({ success: true, message: "Login successful" ,userId: user._id});
    } else {
      return res.status(401).json({ success: false, message: "Invalid username or password" });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
