const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },

    avatar: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    caption: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Trading Cards", "Coins", "Comics", "Figures", "Stamps"],
    },

    likes: {
      type: Number,
      default: 0,
    },

    comments: {
      type: Number,
      default: 0,
    },

    isSaved: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Post", postSchema);