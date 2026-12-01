import userModel from "../models/user.model.js";

export const createUser = async (req, res) => {
  try {
    const { username, email, fullName, age, gender } = req.body;

    if (!username || !email || !fullName || !age || !gender) {
      return res.status(400).json({
        success: false,
        message: "These fields are required for creating your account.",
      });
    }

    const newUser = await userModel.create({
      username,
      email,
      fullName,
      age,
      gender,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
      newUser,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error occured while trying to register a new user",
      err: err.message,
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find();
    res.status(200).json({
      success: true,
      message: "Users' information fetched successfully!",
      users,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error occured while trying to fetch users' information",
      err: err.message,
    });
  }
};

export const getOneUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: false,
      message: "User's information fetched successfully!",
      user,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid user id",
        err: err.message,
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error occured while trying to register a new user",
      err: err.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, fullName, age, gender } = req.body;
    const updates = {};

    if (username !== undefined) updates.username = username;
    if (email !== undefined) updates.email = email;
    if (fullName !== undefined) updates.fullName = fullName;
    if (age !== undefined) updates.age = age;
    if (gender !== undefined) updates.gender = gender;

    if (updates.username) {
      const taken = await userModel.findOne({
        username: username,
        _id: { $ne: id },
      });

      if (taken) {
        return res.status(400).json({
          success: false,
          message: "This username isn't available",
        });
      }
    }

    const updatedUser = await userModel.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "User's details updated successfully!",
      updatedUser
    })
    
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid user id",
        err: err.message,
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error occured while trying to edit user's information",
      err: err.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await userModel.findByIdAndDelete(id);
    if (!deletedUser){
      return res.status(404).json({
        success: false,
        message: "User not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully!",
      deletedUser
    })
  }
  catch (err) {
    if (err.name === "CastError"){
      return res.status(400).json({
        success: false,
        message: "Invalid user id",
        err: err.message
      })
    }

    res.status(500).json({
      success: false,
      message: "Server error occured while trying to delete user",
      err: err.message
    })
  }
}