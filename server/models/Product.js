const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      required: true,
      enum: ["Trading Cards", "Coins", "Comics", "Figures", "Stamps"],
    },

    condition: {
      type: String,
      required: true,
      enum: ["Mint", "Excellent", "Good", "Used"],
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    seller: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", productSchema);