import userModel from "../models/user.model.js";
import postModel from "../models/post.model.js";

export const globalSearch = async (req, res) => {
  try {
    const query = req.query.q?.trim();
    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Please enter a search query",
      });
    }
    const users = await userModel
      .find({
        $or: [
          {
            username: {
              $regex: query.trim(),
              $options: "i",
            },
          },
          {
            fullName: {
              $regex: query.trim(),
              $options: "i",
            },
          },
        ],
      })
      .limit(10);

    const posts = await postModel
      .find({
        caption: {
          $regex: query.trim(),
          $options: "i",
        },
      })
      .populate("user", "username fullName")
      .limit(10);

    res.status(200).json({
      success: true,
      users,
      posts,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error occured while trying to handle search query",
      err: err.message,
    });
  }
};

export const searchUsers = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a search query",
      });
    }

    const users = await userModel
      .find({
        $or: [
          {
            username: {
              $regex: query.trim(),
              $options: "i",
            },
          },
          {
            fullName: {
              $regex: query.trim(),
              $options: "i",
            },
          },
        ],
      })
      .limit(10);

    res.status(200).json({
      success: true,
      results: users.length,
      users,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error occured while trying to handle search query",
      err: err.message,
    });
  }
};

export const searchPosts = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a search query",
      });
    }
    const posts = await postModel
      .find({
        caption: {
          $regex: query.trim(),
          $options: "i",
        },
      })
      .populate("user", "username fullName")
      .limit(10);

    res.status(200).json({
      success: true,
      results: posts.length,
      posts,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error occured while trying to handle search query",
      err: err.message,
    });
  }
};
