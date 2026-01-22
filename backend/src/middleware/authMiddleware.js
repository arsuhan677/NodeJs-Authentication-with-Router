const jwt = require("jsonwebtoken");

const { findUserById } = require("../models/userModel");

// session auth

// const sessionAuth = async (req, res, next) => {
//   if (req.session.userId) {
//     req.userId = req.session.userId;
//     next();
//   } else {
//     res.status(401).json({ message: "Unauthorized: No session found" });
//   }
// };

// jwt auth

const jwtAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ message: "Unauthorized: No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const verifiedToken = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret_key",
    );

    req.userId = verifiedToken.userId;
    req.user = await findUserById(req.userId);

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }

    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
    res.status(401).json({ message: "Internal server error" });
  }
};

module.exports = {
  jwtAuth,
  // sessionAuth
};
