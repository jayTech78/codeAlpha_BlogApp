const commentModel = require("../models/comment.model");
const likeModel = require("../models/like.model");

const addLike = async (req, res) => {
  try {
    const likeObj = {
      userId: req.body.userId,
      postId: req.body.postId,
    };
    const newLike = new likeModel(likeObj);
    await newLike.save();

    res.send({
      status: true,
      message: "Liked Successfully",
    });
  } catch (error) {
    console.log(error);
    res.send({
      status: false,
      message: "Failed to like post",
      error: error.message,
    });
  }
};

const Unlike = async (req, res) => {
  try {
    const { userId, postId } = req.body;

    await likeModel.findOneAndDelete({ userId, postId }).then(() => {
        res.send({status:true, message:'Unliked Successfully'})
    });
  } catch (error) {}
};

const getTotalLikes = async (req, res) => {
  try {
    const { id } = req.body;
    let foundComments = await commentModel.findOne({ id });
    if (foundComments) {
      res.send({
        status: true,
        foundComments,
      });
      res.send({ status: false, message: "Comment Not Found" });
    }
  } catch (error) {
    console.log(error);
    res.send({
      status: false,
      message: "Failed to get comment",
      error: error.message,
    });
  }
};

module.exports = {
  addLike,
  Unlike,
  getTotalLikes,
};
