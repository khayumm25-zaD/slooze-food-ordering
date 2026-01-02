const express = require("express");
const Restaurant = require("../models/Restaurant");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

/**
 * Get restaurants based on user's country
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const restaurants = await Restaurant.find({
      country: req.user.country
    });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
