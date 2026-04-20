const Wallet = require("../models/walletModel");


// ✅ Get Wallet
exports.getWallet = async (req, res) => {
  try {
    const userId = req.user.id;

    let wallet = await Wallet.findOne({ user: userId });

    // Create wallet if not exists
    if (!wallet) {
      wallet = await Wallet.create({
        user: userId,
        balance: 0,
        transactions: [],
      });
    }

    res.status(200).json(wallet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✅ Add Money
exports.addMoney = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount } = req.body;

    // 🔒 Validation
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    let wallet = await Wallet.findOne({ user: userId });

    if (!wallet) {
      wallet = await Wallet.create({
        user: userId,
        balance: 0,
        transactions: [],
      });
    }

    wallet.balance += Number(amount);

    wallet.transactions.push({
      amount: Number(amount),
      type: "credit",
      message: "Money added",
      date: new Date(),
    });

    await wallet.save();

    res.status(200).json(wallet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✅ Deduct Money (for orders)
exports.deductMoney = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount } = req.body;

    // 🔒 Validation
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const wallet = await Wallet.findOne({ user: userId });

    if (!wallet) {
      return res.status(404).json({ message: "Wallet not found" });
    }

    if (wallet.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    wallet.balance -= Number(amount);

    wallet.transactions.push({
      amount: Number(amount),
      type: "debit",
      message: "Order payment",
      date: new Date(),
    });

    await wallet.save();

    res.status(200).json(wallet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};