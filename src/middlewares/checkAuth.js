const jwt = require("jsonwebtoken")

async function checkAuth(req, res, next) {
  const tokenStr = req.headers.authorization
  if(!tokenStr) {
    return res.status(401).json({ message: "Authentication required" })
  }
  try {
    const token = tokenStr.split(" ")[1]
    const decodedInfo = jwt.verify(token, process.env.JWT_SECRET)
    // console.log({ decodedInfo })
    req.userData = { role: decodedInfo.role, id: decodedInfo.id }
    next()
  } catch (error) {
    // console.log({ error })
    res.status(500).json({ message: "Invalid or expired token" })
  }
}

module.exports = checkAuth