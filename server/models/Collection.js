const mongoose = require("mongoose");

const collectionSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    collectionType: {
      type: String,
      enum: ["Owned", "Wishlist", "Selling"],
      required: true,
    },

    estimatedValue: {
      type: Number,
      required: true,
    },

    dateAdded: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Collection", collectionSchema);