const express = require("express");
const router = express.Router();
const Leave = require("../models/leave");
const auth = require("../middleware/auth");

// ✅ Apply leave
router.post("/", auth, async (req, res) => {
  const leave = await Leave.create({
    ...req.body,
    userId: req.user.id,
  });

  res.json(leave);
});

// ✅ Get all leaves
router.get("/", auth, async (req, res) => {
  const leaves = await Leave.findAll({
    where: { userId: req.user.id },
  });

  res.json(leaves);
});

module.exports = router;