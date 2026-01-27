const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "employee"],
      required: true,
    },
  },
  { timestamps: true }
);

/**
 * ❗ FAQAT BITTA ADMIN
 */
userSchema.pre("save", async function (next) {
  if (this.role === "admin") {
    const adminExists = await mongoose.models.User.findOne({ role: "admin" });
    if (adminExists) {
      throw new Error("Faqat bitta admin bo‘lishi mumkin");
    }
  }
  next();
});

module.exports = mongoose.model("User", userSchema);
