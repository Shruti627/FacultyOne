const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  session: { type: mongoose.Schema.Types.ObjectId, ref: "AttendanceSession" },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  status: { type: String, enum: ["present", "absent"], required: true }
});

// 🚨 prevent duplicate attendance
attendanceSchema.index({ session: 1, student: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);