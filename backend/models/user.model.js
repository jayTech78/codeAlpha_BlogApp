const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema(
    {
        userName: String,
        email: String,
        bio: String,
        password: String,
        profilePic: String
    }
)
let saltround = 5

userSchema.pre('save', async function (next) {
  try {
    // Only hash if password is modified
    if (!this.isModified('password')) return next();

    const hashedPassword = await bcrypt.hash(this.password, saltround);
    this.password = hashedPassword;
  } catch (err) {
    next(err);
  }
});



userSchema.methods.validatePassword = function(password, callback)
{
    bcrypt.compare(password, this.password, (err, same)=>
    {
        if(err)
        {
            console.log(err)
        }
        else{
            callback(err, same);
        }
    })
}

let userModel = mongoose.model("users", userSchema);
module.exports = userModel