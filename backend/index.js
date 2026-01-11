const express = require('express');
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");

dotenv.config();

// initialize express
const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(express.urlencoded({ extended: true, limit: '5mb' }));
app.use(express.json({ limit: "5mb" }));
app.use(cors());

// routes
const userRouter = require("./route/user.route");
const postRouter = require("./route/post.route");
const commentRouter = require("./route/comment.route");
const likeRouter = require("./route/like.route");

app.use("/user", userRouter);
app.use("/post", postRouter);
app.use("/comment", commentRouter);
app.use("/like", likeRouter);

// CONNECT DB FIRST
const mongo_url = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/codeAlpha_BlogApp';

mongoose.connect(mongo_url)
  .then(() => {
    console.log('MongoDB Connected Successfully');

    // 🔥 START SERVER ONLY AFTER DB CONNECTS
    app.listen(PORT, () => {
      console.log(`App is running on PORT: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
