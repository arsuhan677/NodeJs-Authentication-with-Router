const express = require("express");
const AuthController = require("../controllers/authController");

const router = express.Router();

router.post("/register", AuthController.register);

// router.post("/login/session", AuthController.authsession)

router.post("/login/jwt", AuthController.jwtLogin);

router.post("/logout", AuthController.logout);

module.exports = router;
