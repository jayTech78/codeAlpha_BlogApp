const express = require("express")
const router = express.Router()
const { addLike, Unlike, getTotalLikes } = require("../controller/like.controller");

router.post("/addLike", addLike);
router.get("/Unlike", Unlike)
router.get("/getTotalLikes",getTotalLikes)

module.exports = router