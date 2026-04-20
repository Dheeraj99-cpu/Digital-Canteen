const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");   
require("dotenv").config();
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// ======================
// MIDDLEWARE
// ======================
app.use(cors());                
app.use(express.json());

// ======================
// ROUTES IMPORT
// ======================
const userRoutes = require("./routes/userRoutes");
const foodRoutes = require("./routes/foodRoutes");
const orderRoutes = require("./routes/orderRoutes");
const walletRoutes = require("./routes/walletRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
// ======================
// ROUTES
// ======================
app.use("/api/users", userRoutes);

app.use("/api/food", foodRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/wallet", walletRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/uploads", express.static("uploads"));

// Test Route
app.get("/", (req, res) => {
  res.send("Backend + MongoDB connected 🚀");
});

// ======================
// MONGODB CONNECTION
// ======================
mongoose
  .connect("mongodb://localhost:27017/canteen")
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => { 
    console.log("❌ MongoDB error:", err);
  });
