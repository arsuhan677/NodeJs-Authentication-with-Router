const { findUserByEmail, createUser } = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { use } = require("react");

const register = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      res.status(400).json({ message: "User already exist!" });
    }

    const user = await createUser({ email, password });
    if (user) {
      res
        .status(201)
        .json({ success: true, message: "User registered", data: user });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// jwt

const jwtLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({ success: false, message: "Missing fields" });
    }
    const user = await findUserByEmail(email);
    if (!user) {
      res.status(404).json({ success: false, message: "User not found" });
    }
    console.log("login user", user);
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET || "secret_key",
      { expiresIn: "1h" },
    );
    res.json({
      success: true,
      message: "Looged in via JWT",
      token,
      user: { id: user.id, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const logout = async (req, res) => {
  req.session.destroy();
  res.json({ message: "Looged out" });
};

module.exports = {
  register,
  jwtLogin,
  // sessionLogin
  logout,
};
