const commentModel = require('../models/comment.model');

const addComment = async (req, res) => {
  try {
    const commentObj = {
      userId: req.body.userId,
      postId: req.body.postId,
      text: req.body.text,

    };
    const newPost = new postModel(commentObj);
    await newPost.save();

    res.send({
      status: true,
      message: "Post added Successfully",
    });
  } catch (error) {
    console.log(error);
    res.send({
      status: false,
      message: "Failed to add post",
      error: error.message,
    });
  }
};

const getCommentsByPostId = async (req, res) => {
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
    addComment,
    getCommentsByPostId
}