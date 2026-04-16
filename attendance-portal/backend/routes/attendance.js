const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const auth = require("../middleware/auth");

// ✅ Check-in
router.post("/checkin", auth, async (req, res) => {
  const today = new Date().toISOString().split("T")[0];

  const existing = await Attendance.findOne({
    where: { userId: req.user.id, date: today },
  });

  if (existing) {
    return res.json({ msg: "Already checked in today" });
  }

  await Attendance.create({
    userId: req.user.id,
    date: today,
    checkIn: new Date(),
  });

  res.json({ msg: "Checked in successfully" });
});

// ✅ Check-out
router.post("/checkout", auth, async (req, res) => {
  const today = new Date().toISOString().split("T")[0];

  const record = await Attendance.findOne({
    where: { userId: req.user.id, date: today },
  });

  if (!record) {
    return res.json({ msg: "Please check in first" });
  }

  record.checkOut = new Date();
  await record.save();

  res.json({ msg: "Checked out successfully" });
});

module.exports = router;

// ✅ Timesheet
router.get("/timesheet", auth, async (req, res) => {
  const records = await Attendance.findAll({
    where: { userId: req.user.id },
    order: [["date", "DESC"]],
  });

  res.json(records);
});