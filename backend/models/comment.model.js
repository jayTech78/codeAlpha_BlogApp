const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
  text: String,
  createdAt: { type: Date, default: Date.now },
  totalComments: Number
});

let commentModel = mongoose.model("comments", commentSchema)
module.exports = commentModel;
