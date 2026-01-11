const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const cloudinary = require("cloudinary").v2;
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

const signUp = async (req, res) => {
    try {
        // console.log('got here')
        const { userName, email, password, bio } = req.body
        if (!userName && !email && !password && !bio && !req.file) {
            res.send({ status: false, message: 'All inputs are required' })
        }
        const uploadImage = await cloudinary.uploader.upload(req.file.path)
        const userObj = {
            userName,
            email,
            password,
            bio,
            profilePic: uploadImage.secure_url
        }
        const form = new userModel(userObj)
        await form.save()
        res.send({ status: true, message: "Sign Up Successfully", user: form.toObject() })
    } catch (error) {
        console.log(error);
        res.send({ status: false, message: "There was an error:" + error.message })
    }
}
const signIn = async (req, res) => {
    
    let { email, password } = req.body
    userModel.findOne({email}).then((user) => {
        if (!user) {
            res.send({ status: false, message: "User Not Found!!!" })
        }
        else {
            let secret = process.env.SECRET
            user.validatePassword(password, (err, same) => {
                if (err) {
                    res.send({ status: false, message: "Invalid Password" })
                }
                else {
                    // console.log(user)
                    let token = jwt.sign({ email }, secret, { expiresIn: "1H" });
                    res.send({
                        status: true,
                        user_Id: user._id,
                        role: "customer",
                        token,
                        //role and userID to be continued tomorrow
                    });
                }
            })
        }
    })
}
module.exports = { signUp, signIn }