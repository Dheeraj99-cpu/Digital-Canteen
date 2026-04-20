const express = require("express");
const router = express.Router();

const {
  getWallet,
  addMoney,
  deductMoney,
} = require("../controller/walletController");

const { verifyToken, authorizeRoles } = require("../middleware/auth");

// ✅ Customer Wallet
router.get("/", verifyToken, authorizeRoles("customer"), getWallet);

// ✅ Add Money
router.post("/add", verifyToken, authorizeRoles("customer"), addMoney);

// ✅ Deduct Money (use in order API)
router.post("/deduct", verifyToken, authorizeRoles("customer"), deductMoney);

module.exports = router;