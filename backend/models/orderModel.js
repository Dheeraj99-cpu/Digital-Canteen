const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    // 👤 User reference
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 🛒 Items ordered
    items: [
      {
        name: {
          type: String,
          required: true,
        },
        price: {
          type: Number,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        image: String,
      },
    ],

    // 💰 Total price
    totalAmount: {
      type: Number,
      required: true,
    },

    // 📦 Order status
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "preparing",
        "ready",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },

    // ⏱️ Estimated ready time
    estimatedTime: {
      type: Number,
      default: 15,
    },

    // ⏰ Track status updates
    statusHistory: [
      {
        status: String,
        time: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);


// ✅ FIXED PRE-SAVE HOOK (SAFE VERSION)
orderSchema.pre("save", function () {
  // Ensure array exists (important fix)
  if (!this.statusHistory) {
    this.statusHistory = [];
  }

  // Add initial status only for new order
  if (this.isNew && this.statusHistory.length === 0) {
    this.statusHistory.push({
      status: this.status,
      time: new Date(),
    });
  }
});


module.exports = mongoose.model("Order", orderSchema);