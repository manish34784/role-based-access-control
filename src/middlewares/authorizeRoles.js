
function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    const { role } = req.userData;
    if(!allowedRoles.includes(role)) {
      return res.status(403).json({ message: "Access Denied" })
    }
    next();
  }
}

module.exports = authorizeRoles;