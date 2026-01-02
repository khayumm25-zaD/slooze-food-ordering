const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    country: {
      type: String,
      enum: ["INDIA", "USA"],
      required: true
    },
    menuItems: [
      {
        name: String,
        price: Number
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Restaurant", restaurantSchema);
