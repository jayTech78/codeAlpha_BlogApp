const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema(
    {
        fullName: String,
        email: String,
        role: String,
        password: String,
    }
)
let saltround = 5

userSchema.pre("save", function(next)
{
    bcrypt.hash(this.password, saltround,function (err, hashedPassword)
    {
        if(err)
        {
            console.log(err)
        }
        else{
            this.password = hashedPassword
            next()
        }
    })
})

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