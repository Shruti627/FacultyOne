const express = require("express");
const Subject = require("../models/Subject");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  if (req.user.role !== "teacher") {
    return res.status(403).json({ msg: "Only teacher can add subject" });
  }

  const subject = new Subject(req.body);
  await subject.save();

  res.json(subject);
});

router.get("/", auth, async (req, res) => {
  const subjects = await Subject.find();
  res.json(subjects);
});

module.exports = router;