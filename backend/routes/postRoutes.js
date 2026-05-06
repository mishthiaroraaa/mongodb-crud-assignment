const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// Create Post
router.post("/", async (req, res) => {
  const post = new Post(req.body);
  const savedPost = await post.save();
  res.json(savedPost);
});

// Get All Posts with User Info
router.get("/", async (req, res) => {
  const posts = await Post.find().populate("userId");
  res.json(posts);
});

module.exports = router;