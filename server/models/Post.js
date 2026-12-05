const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, default: "" },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    date: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);