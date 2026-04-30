const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { Groq } = require("groq-sdk");

// 1️⃣ Load .env
dotenv.config();

// 2️⃣ Create Express app
const app = express();
app.use(cors());
app.use(express.json()); // ✅ must be before routes
app.use("/api/ai", require("./routes/aiAssignmentRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use("/api/subjects", require("./routes/subjectRoutes"));
// 3️⃣ Connect MongoDB
connectDB();

// 4️⃣ Initialize Groq client
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// 5️⃣ Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

// 6️⃣ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
