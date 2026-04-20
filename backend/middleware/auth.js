const jwt = require("jsonwebtoken");

// ✅ Verify Token Middleware
exports.verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "No token provided or invalid format"
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // { id, role }
    next();

  } catch (error) {
      console.log("JWT ERROR:", error.message);
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

// ✅ Role-Based Authorization
exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    console.log("👉 USER:", req.user);        // DEBUG
    console.log("👉 ROLE:", req.user?.role);  // DEBUG
    console.log("👉 ALLOWED:", roles);        // DEBUG

    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied"
      });
    }
    next();
  };
};