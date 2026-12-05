const mongoose = require("mongoose");
const Post = require("../models/Post");

const formatPostDate = () =>
  new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

// GET /api/posts - Fetch all blog posts (newest first)
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    return res.status(200).json(posts);
  } catch (error) {
    console.error("Get all posts error:", error);
    return res.status(500).json({ message: "Server error fetching posts" });
  }
};

// GET /api/posts/:id - Fetch a single blog post by ID
const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    return res.status(200).json(post);
  } catch (error) {
    console.error("Get post by ID error:", error);
    return res.status(500).json({ message: "Server error fetching post" });
  }
};

// POST /api/posts - Create a new blog post
const createPost = async (req, res) => {
  try {
    const { title, content, image, author, date } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const newPost = await Post.create({
      title: title.trim(),
      content: content.trim(),
      image: image ? image.trim() : "",
      date: date || formatPostDate(),
      author: author || (req.user && req.user.id) || undefined
    });

    return res.status(201).json({
      message: "Post created successfully",
      post: newPost
    });
  } catch (error) {
    console.error("Create post error:", error);
    return res.status(500).json({ message: "Server error creating post" });
  }
};

// PUT /api/posts/:id - Update an existing blog post
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const { title, content, image, date } = req.body;
    const updatedFields = {};

    if (title !== undefined) updatedFields.title = title.trim();
    if (content !== undefined) updatedFields.content = content.trim();
    if (image !== undefined) updatedFields.image = image.trim();
    if (date !== undefined) updatedFields.date = date;

    const updatedPost = await Post.findByIdAndUpdate(id, updatedFields, {
      new: true,
      runValidators: true
    });

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    return res.status(200).json({
      message: "Post updated successfully",
      post: updatedPost
    });
  } catch (error) {
    console.error("Update post error:", error);
    return res.status(500).json({ message: "Server error updating post" });
  }
};

// DELETE /api/posts/:id - Delete a blog post
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const deletedPost = await Post.findByIdAndDelete(id);
    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    return res.status(200).json({
      message: "Post deleted successfully",
      id: deletedPost._id
    });
  } catch (error) {
    console.error("Delete post error:", error);
    return res.status(500).json({ message: "Server error deleting post" });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};