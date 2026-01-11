const express = require("express")
const router = express.Router()
const {addComment, getCommentsByPostId} = require("../controller/comment.controller")

router.post("/addComment", addComment);
router.get("/getCommentsByPostId", getCommentsByPostId)

module.exports = router