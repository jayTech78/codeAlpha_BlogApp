const postModel = require("../models/post.model");
const cloudinary = require("cloudinary").v2;
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

const addPost = async (req, res) => {
  try {
    const postObj = {
      userId: req.body.userId,
      content: req.body.content,
    };
    const newPost = new postModel(postObj);
    await newPost.save();

    // console.log('Feed Added successfully')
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
const like =async (req,res)=>
{
  try{
const {userId, postId} = req.body;

  await postModel.findByIdAndUpdate(
    postId,
    { $addToSet: { likes: userId} }
  );
  return res.send({status:true, message:"Post Liked"});
  }
  catch(error)
  {
    return res.send({status:false, message: err.message})
  }

}
const unlike = async (req,res)=>
{
  try {
    const{userId, postId} = req.body
    await postModel.findByIdAndUpdate(postId,
      {$pull:{likes:userId}}
    );
    res.send({statustrue, message:"Post Unliked"})
  } catch (error) {
    res.send({status:false, message:error.message})
  }
}

const addComment = async (req,res)=>
{ 
  await postModel.findByIdAndUpdate(req.body.postId,{
    $push:{comments:{userId:req.body.userId,text:req.body.text}}
  });
  res.json({status:true});
};

const getPostsByUserId = async (req, res) => {
  try {
    const { id } = req.body;
    let foundPost = await postModel.findOne({ id });
    if (foundPost) {
      res.send({
        status: true,
        foundPost,
      });
      res.send({ status: false, message: "Post Not Found" });
    }
  } catch (error) {
    console.log(error);
    res.send({
      status: false,
      message: "Failed to get post",
      error: error.message,
    });
  }
};

const getPosts = async (req, res) => {
  try {
    const posts = await postModel.find();

    if (posts.length === 0)  {
      return res.send({
        status: false,
        message: "No posts Added",
      });
    }
    console.log('posts:',posts)
    res.send({
      status: true,
      posts,
    });
  } catch (error) {
    console.log(error);
    res.send({
      status: false,
      message: "Failed to fetch posts",
    });
  }
};

module.exports = {
  addPost,
  getPostsByUserId,
  getPosts,
  like,
  unlike,
  addComment
};