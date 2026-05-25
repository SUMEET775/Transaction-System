const express = require("express");

const authRoutes = express.Router();
const authController = require("../controllers/auth.controller")


authRoutes.post("/register",authController.userRegisterController)

authRoutes.post("/login",authController.userLoginController)

authRoutes.post("/logout",authController.userLogoutController)


module.exports = authRoutes;
