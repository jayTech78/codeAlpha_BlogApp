const mongoose = require("mongoose");

const followSchema = new mongoose.Schema({
  followerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  followingId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

let followModel = mongoose.model("follows", followSchema)
module.exports = followModel;
