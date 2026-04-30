const express = require("express");
const Groq = require("groq-sdk");

const router = express.Router();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

router.post("/questions", async (req, res) => {
  const { topic } = req.body || {};

  if (!topic || topic.trim() === "") {
    return res.status(400).json({ msg: "Topic is required" });
  }

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile", // valid Groq model
      messages: [
        {
          role: "user",
          content: `Generate exactly 5 technical interview questions on ${topic}`
        }
      ],
      temperature: 0.5
    });

    res.json({
      questions: completion.choices[0].message.content
    });

  } catch (error) {
    console.error("Groq Error:", error);
    res.status(500).json({
      msg: "Error generating questions",
      error: error.message
    });
  }
});

module.exports = router;
