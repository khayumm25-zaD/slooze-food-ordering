const express = require("express");
const Order = require("../models/Order");
const Restaurant = require("../models/Restaurant");
const authMiddleware = require("../middleware/auth");
const authorizeRoles = require("../middleware/role");

const router = express.Router();

/**
 * Create order
 * ADMIN, MANAGER, MEMBER allowed
 */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { restaurantId, items } = req.body;

    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    // Country restriction
    if (restaurant.country !== req.user.country) {
      return res.status(403).json({ message: "Country access restricted" });
    }

    const order = await Order.create({
      userId: req.user.id,
      restaurantId,
      items
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * Cancel order
 * Only ADMIN & MANAGER
 */
router.post(
  "/:orderId/cancel",
  authMiddleware,
  authorizeRoles(["ADMIN", "MANAGER"]),
  async (req, res) => {
    try {
      const order = await Order.findById(req.params.orderId);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      order.status = "CANCELLED";
      await order.save();

      res.json({ message: "Order cancelled successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;
