const User = require("../models/userModel");
const Order = require("../models/orderModel");

exports.getDashboardStats = async (req, res) => {
  try {
    // ✅ Total Users
    const totalUsers = await User.countDocuments();

    // ✅ Total Orders + Revenue
    const orderStats = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: "$total" },
        },
      },
    ]);

    // ✅ Orders by Status
    const statusStats = await Order.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    // ✅ Top Customers (highest spending)
    const topCustomers = await Order.aggregate([
      {
        $group: {
          _id: "$user",
          totalSpent: { $sum: "$total" },
        },
      },
      {
        $sort: { totalSpent: -1 },
      },
      {
        $limit: 5,
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: "$user",
      },
      {
        $project: {
          _id: 0,
          name: "$user.name",
          email: "$user.email",
          totalSpent: 1,
        },
      },
    ]);

    // ✅ Daily Revenue
    const dailyRevenue = await Order.aggregate([
      {
        $group: {
          _id: {
            day: { $dayOfMonth: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          total: { $sum: "$total" },
        },
      },
      {
        $sort: { "_id.day": 1 },
      },
    ]);

    res.json({
      totalUsers,
      totalOrders: orderStats[0]?.totalOrders || 0,
      totalRevenue: orderStats[0]?.totalRevenue || 0,
      statusStats,
      topCustomers,
      dailyRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};