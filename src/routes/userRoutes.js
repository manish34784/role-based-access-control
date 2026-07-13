const express = require('express');
const checkAuth = require('../middlewares/checkAuth');
const authorizeRoles = require('../middlewares/authorizeRoles');

const router = express.Router();


router.get("/admin", checkAuth, authorizeRoles("admin"), (req, res) => {
  const { role } = req.userData;
  return res.status(200).json({ message: `Welcome ${role} on route admin!` })
})

router.get("/manager", checkAuth, authorizeRoles("admin", "manager"), (req, res) => {
  const { role } = req.userData;
  return res.status(200).json({ message: `Welcome ${role} on route manager!` })
})

router.get("/user", checkAuth, authorizeRoles("admin", "manager", "user"), (req, res) => {
  const { role } = req.userData;
  return res.status(200).json({ message: `Welcome ${role} on route user!` })
})


exports.userRouter = router;