const express = require("express");
const User = require("../models/User");

const router = express.Router();

// Get all users except logged-in user
router.get("/:userId", async (req, res) => {
  try {
    const users = await User.find({
      _id: { $ne: req.params.userId }
    }).select("name email");

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
