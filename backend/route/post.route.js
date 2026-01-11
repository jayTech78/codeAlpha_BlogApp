const express = require("express")
const router = express.Router()
const { addPost, getPosts, getPostsByUserId, like, unlike, addComment } = require("../controller/post.controller");

router.post("/addPost", addPost);
router.get("/getPostsByUserId/:id", getPostsByUserId)
router.get("/getPosts",getPosts)
router.post('/like',like);
router.post('/unlike',unlike);
router.post('/addComment',addComment);

module.exports = router