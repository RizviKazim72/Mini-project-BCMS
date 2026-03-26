const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // if token is missing
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized, token is missing" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const currentUser = await userModel.findById(decoded.id);

    if (!currentUser) {
      return res.status(401).json({ message: "Unauthorized, user not found" });
    }
    req.user = currentUser;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized, token is invalid" });
  }
};

module.exports = { protect };
