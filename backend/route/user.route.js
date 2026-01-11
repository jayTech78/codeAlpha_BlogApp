const express = require("express")
const router = express.Router()
const {signUp, signIn} = require("../controller/user.controller")
const upload = require("../middleware/upload")

router.post("/signUp",upload.single("profilePicture"), signUp);
router.post("/signIn", signIn)

module.exports = router