const express = require("express");
const { signup, login } = require("../controllers/authController");

const route = express.Router();


route.post("/register", signup)
route.post("/login", login)


exports.authRouter = route;