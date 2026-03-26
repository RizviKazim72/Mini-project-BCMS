const User = require("../models/user.model");
const { generateToken } = require("../utils/generateToken");
const { sanitizeUser } = require("../utils/sanitizeUser");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // If user is already registered
    const existingUser = await User.findOne({ email });

    // if user already exists with this email
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists with this email",
      });
    }

    // Create new User
    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    // generate token
    const token = generateToken(user._id, user.role);

    // sending response to client
    res.status(201).json({
      message: "User registered successfully",
      user: sanitizeUser(user),
      token: token,
    });
  } catch (error) {
    console.error("Error in registerUser:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email }).select("+password");

    // if user does not exist with this email
    if (!existingUser) {
      return res.status(400).json({
        message: "User does not exist",
      });
    }

    // compare password of login user
    const isPasswordMatch = await existingUser.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // generate token
    const token = generateToken(existingUser._id, existingUser.role);

    // sending response to client
    res.status(200).json({
      message: "User logged in successfully",
      user: sanitizeUser(existingUser),
      token: token,
    });
  } catch (error) {
    console.error("Error in loginUser:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const currentUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Current user fetched successfully",
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("Error in currentUser:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const logOutUser = async (req, res) => {
  try {
    // Invalidate the token on the client side by sending an empty token
    res.status(200).json({
      message: "User logged out successfully",
      token: "",
    });
  } catch (error) {
    console.error("Error in logOutUser:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const updateIndustry = async (req, res) => {
  try {
    const userId = req.user._id;
    const { industryType } = req.body;

    // Validate industry type
    const validIndustries = ['government', 'healthcare', 'education', 'technology', 'finance', 'retail', 'manufacturing', 'other'];
    if (!validIndustries.includes(industryType)) {
      return res.status(400).json({
        message: "Invalid industry type",
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { industryType, profileCompleted: true },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Industry type updated successfully",
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("Error in updateIndustry:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = { registerUser, loginUser, currentUser, logOutUser, updateIndustry };
