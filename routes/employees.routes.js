const express = require("express");
const Employee = require("../models/Employee");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

const router = express.Router();

/* GET */
router.get("/", auth, role("admin"), async (req, res) => {
  const employees = await Employee.find().sort({ createdAt: -1 });
  res.json(employees);
});

/* POST */
router.post("/", auth, role("admin"), async (req, res) => {
  const employee = await Employee.create(req.body);
  res.status(201).json(employee);
});

/* PUT */
router.put("/:id", auth, role("admin"), async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.json(employee);
});

/* DELETE */
router.delete("/:id", auth, role("admin"), async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Xodim o‘chirildi" });
});

module.exports = router;
