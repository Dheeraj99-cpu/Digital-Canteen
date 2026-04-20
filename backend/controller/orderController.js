const Order = require("../models/orderModel");
const Wallet = require("../models/walletModel");


// ================= CREATE ORDER =================
exports.createOrder = async (req, res) => {
  try {
    const { items, total } = req.body;
    const userId = req.user?.id;

    // ✅ Validate user
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // ✅ Validate items
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // ✅ Recalculate total safely
    const calculatedTotal = items.reduce(
      (acc, item) => acc + Number(item.price) * Number(item.quantity),
      0
    );

    // ✅ Fix floating / type mismatch
    if (Math.round(calculatedTotal) !== Math.round(total)) {
      return res.status(400).json({
        message: "Invalid total amount",
      });
    }

    // ✅ Get or create wallet
    let wallet = await Wallet.findOne({ user: userId });

    if (!wallet) {
      wallet = await Wallet.create({
        user: userId,
        balance: 500, // 👉 give default balance (important)
        transactions: [],
      });
    }

    // ✅ Ensure transactions array exists (VERY IMPORTANT FIX)
    if (!wallet.transactions) {
      wallet.transactions = [];
    }

    // ✅ Check balance
    if (wallet.balance < total) {
      return res.status(400).json({
        message: "Insufficient wallet balance",
      });
    }

    // 💸 Deduct balance
    wallet.balance -= total;

    wallet.transactions.push({
      amount: total,
      type: "debit",
      message: "Food order payment",
      date: new Date(),
    });

    await wallet.save();

    // ✅ Create order
    const order = new Order({
  userId: userId, // ✅ FIXED
  items: items.map((item) => ({
    name: item.name,
    price: Number(item.price),
    quantity: Number(item.quantity),
  })),
  totalAmount: calculatedTotal, // ✅ FIXED
  status: "pending",
  statusHistory: [{ status: "pending", date: new Date() }],
});

    await order.save();

    res.status(201).json({
      message: "Order placed successfully",
      order,
      remainingBalance: wallet.balance,
    });

  } catch (error) {
    console.log("❌ ORDER ERROR:", error.message);
    console.log(error);

    res.status(500).json({
      message: error.message, // 👈 show real error
    });
  }
};


// ================= GET ALL ORDERS =================
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error("GET ORDERS ERROR:", error); // 🔥 ADD THIS
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};


// ================= GET USER ORDERS =================
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({ userId: userId }) // ✅ FIXED
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.error("Get User Orders Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= UPDATE ORDER STATUS =================
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;

    order.statusHistory.push({
      status,
      date: new Date(),
    });

    await order.save();

    // ✅ return populated order (better for frontend)
    const updatedOrder = await Order.findById(order._id)
      .populate("user", "name email");

    res.status(200).json(updatedOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Update failed" });
  }
};


// ================= DELETE ORDER =================
exports.deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);

    res.json({ message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};