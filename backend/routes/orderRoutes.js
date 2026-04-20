const express = require("express");
const router = express.Router();

const {
  createOrder,
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
  deleteOrder,
} = require("../controller/orderController");

const {
  verifyToken,
  authorizeRoles,
} = require("../middleware/auth");

// ================= CREATE ORDER (Customer) =================
router.post(
  "/create",
  verifyToken,
  authorizeRoles("customer"),
  createOrder
);

// ================= GET ALL ORDERS (Admin + Kitchen) =================
router.get(
  "/",
  verifyToken,
  authorizeRoles("admin", "kitchen"),
  getAllOrders
);

// ================= GET LOGGED-IN USER ORDERS =================
router.get(
  "/my",
  verifyToken,
  authorizeRoles("customer"),
  getUserOrders
);

// ================= UPDATE ORDER STATUS (Kitchen + Admin) =================
router.put(
  "/:id",
  verifyToken,
  authorizeRoles("admin", "kitchen"),
  updateOrderStatus
);

// ================= DELETE ORDER (Admin only) =================
router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("admin"),
  deleteOrder
);

module.exports = router;