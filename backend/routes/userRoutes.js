const express = require("express");
const router = express.Router();

const { googleLogin } = require("../controller/googleLogin");
const { verifyToken, authorizeRoles } = require("../middleware/auth");

const {
  signup,
  login,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controller/userController");


// ======================
// AUTH ROUTES
// ======================
router.post("/signup", signup);
router.post("/login", login);
router.post("/google-login", googleLogin);


// ======================
// USER CRUD ROUTES
// ======================

// 👉 Get all users (Admin only)
router.get(
  "/users",
  verifyToken,
  getAllUsers
);

// 👉 Get single user (Logged in user or admin)
router.get(
  "/users/:id",
  verifyToken,
  getUserById
);

// 👉 Update user (User himself or admin)
router.put(
  "/update/:id",
  verifyToken,
  updateUser
);

// 👉 Delete user (Admin only)
router.delete(
  "/delete/:id",
  verifyToken,
  deleteUser
);


// ======================
// ADMIN ROUTE TEST
// ======================
router.get(
  "/admin",
  verifyToken,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({ message: "Admin panel access" });
  }
);

module.exports = router;