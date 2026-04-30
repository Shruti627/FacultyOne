const express = require("express");
const mongoose = require("mongoose");

const AttendanceSession = require("../models/AttendanceSession");
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");
const auth = require("../middleware/authMiddleware");

const router = express.Router();


// 🔹 1. SINGLE STUDENT PERCENTAGE
router.get("/percentage/:studentId", auth, async (req, res) => {
  try {
    const { studentId } = req.params;
    const { subjectId, startDate, endDate } = req.query;

    let sessionFilter = {};

    if (subjectId) sessionFilter.subject = subjectId;

    if (startDate && endDate) {
      sessionFilter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const sessions = await AttendanceSession.find(sessionFilter).select("_id");
    const sessionIds = sessions.map(s => s._id);

    const result = await Attendance.aggregate([
      {
        $match: {
          student: new mongoose.Types.ObjectId(studentId),
          session: { $in: sessionIds }
        }
      },
      {
        $group: {
          _id: "$student",
          totalLectures: { $sum: 1 },
          presentCount: {
            $sum: {
              $cond: [{ $eq: ["$status", "present"] }, 1, 0]
            }
          }
        }
      },
      {
        $project: {
          totalLectures: 1,
          presentCount: 1,
          percentage: {
            $cond: [
              { $eq: ["$totalLectures", 0] },
              0,
              {
                $multiply: [
                  { $divide: ["$presentCount", "$totalLectures"] },
                  100
                ]
              }
            ]
          }
        }
      }
    ]);

    res.json(result[0] || {
      totalLectures: 0,
      presentCount: 0,
      percentage: 0
    });

  } catch (err) {
    res.status(500).json({ msg: "Error", error: err.message });
  }
});


// 🔹 2. ALL STUDENTS PERCENTAGE
router.get("/percentage", auth, async (req, res) => {
  try {
    const { subjectId, startDate, endDate } = req.query;

    let sessionFilter = {};

    if (subjectId) sessionFilter.subject = subjectId;

    if (startDate && endDate) {
      sessionFilter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const sessions = await AttendanceSession.find(sessionFilter).select("_id");
    const sessionIds = sessions.map(s => s._id);

    const result = await Attendance.aggregate([
      { $match: { session: { $in: sessionIds } } },

      {
        $group: {
          _id: "$student",
          totalLectures: { $sum: 1 },
          presentCount: {
            $sum: {
              $cond: [{ $eq: ["$status", "present"] }, 1, 0]
            }
          }
        }
      },

      {
        $project: {
          studentId: "$_id",
          totalLectures: 1,
          presentCount: 1,
          percentage: {
            $cond: [
              { $eq: ["$totalLectures", 0] },
              0,
              {
                $multiply: [
                  { $divide: ["$presentCount", "$totalLectures"] },
                  100
                ]
              }
            ]
          }
        }
      },

      {
        $lookup: {
          from: "students",
          localField: "studentId",
          foreignField: "_id",
          as: "student"
        }
      },
      { $unwind: "$student" },

      {
        $project: {
          name: "$student.name",
          roll: "$student.roll",
          branch: "$student.branch",
          totalLectures: 1,
          presentCount: 1,
          percentage: 1
        }
      }
    ]);

    res.json(result);

  } catch (err) {
    res.status(500).json({ msg: "Error", error: err.message });
  }
});


// 🔹 3. SUBJECT-WISE AVERAGE ATTENDANCE
router.get("/subject-average", auth, async (req, res) => {
  try {
    const result = await Attendance.aggregate([
      {
        $lookup: {
          from: "attendancesessions",
          localField: "session",
          foreignField: "_id",
          as: "session"
        }
      },
      { $unwind: "$session" },

      {
        $group: {
          _id: "$session.subject",
          total: { $sum: 1 },
          present: {
            $sum: {
              $cond: [{ $eq: ["$status", "present"] }, 1, 0]
            }
          }
        }
      },

      {
        $project: {
          subjectId: "$_id",
          percentage: {
            $multiply: [
              { $divide: ["$present", "$total"] },
              100
            ]
          }
        }
      }
    ]);

    res.json(result);

  } catch (err) {
    res.status(500).json({ msg: "Error", error: err.message });
  }
});


// 🔹 4. LOW ATTENDANCE (<75%)
router.get("/low-attendance", auth, async (req, res) => {
  try {
    const result = await Attendance.aggregate([
      {
        $group: {
          _id: "$student",
          total: { $sum: 1 },
          present: {
            $sum: {
              $cond: [{ $eq: ["$status", "present"] }, 1, 0]
            }
          }
        }
      },

      {
        $project: {
          studentId: "$_id",
          percentage: {
            $multiply: [
              { $divide: ["$present", "$total"] },
              100
            ]
          }
        }
      },

      {
        $match: {
          percentage: { $lt: 75 }
        }
      },

      {
        $lookup: {
          from: "students",
          localField: "studentId",
          foreignField: "_id",
          as: "student"
        }
      },
      { $unwind: "$student" },

      {
        $project: {
          name: "$student.name",
          roll: "$student.roll",
          percentage: 1
        }
      }
    ]);

    res.json(result);

  } catch (err) {
    res.status(500).json({ msg: "Error", error: err.message });
  }
});

module.exports = router;