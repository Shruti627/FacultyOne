const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true 
    },

    email: { 
      type: String, 
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: { 
      type: String, 
      required: true 
    },

    role: { 
      type: String, 
      enum: ["teacher"],   // 🔥 restrict since only teachers
      default: "teacher"
    }
  },
  { timestamps: true } // 🔥 important for analytics later
);

module.exports = mongoose.model("User", userSchema);