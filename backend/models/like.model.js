const mongoose = require("mongoose");
const likeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
});

let likeModel = mongoose.model("likes", likeSchema);
module.exports = likeModel;
