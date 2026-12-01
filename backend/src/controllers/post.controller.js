import postModel from "../models/post.model.js";

export const createPost = async (req, res) => {
  try {
    const { user, caption } = req.body;
    if (!user || !caption) {
      return res.status(400).json({
        success: false,
        message: "Username and caption are required for creating a new post",
      });
    }

    const newPost = await postModel.create({
      user,
      caption,
    });
    await newPost.populate("user", "username fullName");

    res.status(201).json({
      success: true,
      message: "Post created successfully!",
      newPost,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error occured while trying to create new post",
      err: err.message,
    });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const posts = await postModel.find().populate("user", "username fullName");
    res.status(200).json({
      success: true,
      message: "All posts fetched successfullly!",
      posts,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error occured while trying to fetch all posts",
      err: err.message,
    });
  }
};

export const getOnePost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await postModel.findById(id).populate("user", "username fullName");
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Post details fetched successfully!",
      post,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid post id",
        err: err.name,
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error occured while trying to get post details",
      err: err.message,
    });
  }
};

export const editPost = async (req, res) => {
  try {
    const { id } = req.params;
    const { caption } = req.body;

    const updates = {};

    if (caption !== undefined) updates.caption = caption;
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide atleast one field to update",
      });
    }

    const updatedPost = await postModel.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Post updated successfully!",
      updatedPost,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid post id",
        err: err.name,
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error occured while trying to edit post",
      err: err.message,
    });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPost = await postModel.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Post deleted successfully!",
      deletedPost,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid post id",
        err: err.name,
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error occured while trying to delete post",
      err: err.message,
    });
  }
};
