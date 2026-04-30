const mongoose = require("mongoose");

const attendanceSessionSchema = new mongoose.Schema({
  subject: { type: mongoose.Schema.Types.ObjectId, ref: "Subject" },
  date: { type: Date, default: Date.now },
  time: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

module.exports = mongoose.model("AttendanceSession", attendanceSessionSchema);