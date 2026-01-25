const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const bcrypt = require("bcryptjs");

const router = express.Router();
router.post("/users", auth, role("admin"), async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "Barcha maydonlar majburiy" });
    }

    const existUser = await User.findOne({ email });
    if (existUser) {
      return res.status(400).json({ message: "Email mavjud" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "user",
    });

    res.status(201).json({
      message: "User yaratildi",
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
/**
 * GET → barcha userlar
 */
router.get("/users", auth, role("admin"), async (req, res) => {
  const users = await User.find({ role: "user" }).select("-password");
  res.json(users);
});

/**
 * GET → bitta user
 */
router.get("/users/:id", auth, role("admin"), async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User topilmadi" });
  res.json(user);
});

/**
 * PUT → user yangilash
 */
router.put("/users/:id", auth, role("admin"), async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const updateData = { fullName, email };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User topilmadi" });
    }

    res.json({
      message: "User yangilandi",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * DELETE → user o‘chirish
 */
router.delete("/users/:id", auth, role("admin"), async (req, res) => {
  const deletedUser = await User.findByIdAndDelete(req.params.id);
  if (!deletedUser)
    return res.status(404).json({ message: "User topilmadi" });

  res.json({ message: "User o‘chirildi" });
});

module.exports = router;
