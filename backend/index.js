const express = require('express');
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors")

dotenv.config();

//initialize express
const app = express();
const PORT = process.env.PORT || 5000

//middleware
app.use(express.urlencoded({extended:true, limit: '5mb'}));
app.use(express.json({limit: "5mb"}));
app.use(cors());

//Import Routes 
const userRouter = require("../backend/route/user.route")
const productRouter = require("../backend/route/product.route")
const orderRouter = require("../backend/route/order.route")

app.use("/user", userRouter)
app.use("/product", productRouter)
app.use("/order", orderRouter)

//connecting to mongoDB
app.listen(PORT,()=>
{
    console.log("app is running on PORT:", PORT)
})

const mongo_url = 'mongodb://localhost:27017/codeAlpha_Ecommerce';
mongoose.connect(mongo_url)
.then(()=>
{
    console.log('Mongo Connected Successfully');
}).catch((err)=>
{
    console.log('There was an error:'+err)
})