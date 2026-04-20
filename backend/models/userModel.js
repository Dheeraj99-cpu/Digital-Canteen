const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  provider: {
    type: String,
    enum: ["local", "google"],
    default: "local",
  },

 role: {
  type: String,
  enum: ["customer", "admin", "kitchen"], // ✅ new roles
  default: "customer", // ✅ default role
}
},
{ timestamps: true }
);

module.exports = mongoose.model("User", userSchema);