const express = require("express");
const router = express.Router();

const { getDashboardStats } = require("../controller/dashboardController");
const { verifyToken, authorizeRoles } = require("../middleware/auth");

// Only admin access
router.get("/", verifyToken, authorizeRoles("admin"), getDashboardStats);

module.exports = router;