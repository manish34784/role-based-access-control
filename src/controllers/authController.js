const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');


async function signup(req, res) {
  const { username, password, role } = req.body;
  // console.log({ username, password, role })

  try {
    const foundUser = await UserModel.findOne({ username })
    // console.log({ foundUser })
    if(foundUser) {
      return res.status(409).json("username already taken, choose different username")
    }
    const hashedPass = await bcrypt.hash(password, 12)
    const userInfo = {username, password: hashedPass, role}
    const newUser = new UserModel(userInfo)
    // console.log({ userInfo, newUser })
    const savedUser = await newUser.save();
    const { _id, password: _, ...userWithoutPass } = savedUser.toObject({ getters: true });
    // console.log({ userWithoutPass })
    res.status(201).json({ message: "User successfully registered", payload: { user: userWithoutPass } })
  } catch (error) {
    // console.log({ error })
    res.status(500).json({ message: "Unexpected server error" })
  }
}

async function login(req, res) {
  const { username, password } = req.body;
  // console.log({ secret: process.env.JWT_SECRET })

  try {
    const foundUser = await UserModel.findOne({ username })
    // console.log({ foundUser })
    if(!foundUser) {
      return res.status(404).json({ message: "User not found" })
    }
    const isValidPass = await bcrypt.compare(password, foundUser.password);
    // console.log({ isValidPass })
    if(!isValidPass) {
      return res.status(401).json({ message: "Invalid Credentials" })
    }
    const accessToken = jwt.sign({ role: foundUser.role, id: foundUser._id }, process.env.JWT_SECRET, { expiresIn: "1h" })
    // console.log({ accessToken })
    const { _id, password: _, ...userToReturn } = foundUser.toObject({ getters: true });
    res.status(200).json({ message: "Login Successful", payload: { user: userToReturn, accessToken } })
  } catch (error) {
    // console.log({ error })
    res.status(500).json({ message: "Unexpected Server Error" })
  }
}

module.exports = {
  signup, login
}