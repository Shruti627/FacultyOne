const express = require("express");
const axios = require("axios");

const router = express.Router();

router.post("/questions", async (req, res) => {
  const { topic } = req.body;

  if (!topic) {
    return res.status(400).json({ msg: "Topic is required" });
  }

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `Generate exactly 5 technical interview questions on ${topic}.`
              }
            ]
          }
        ]
      }
    );

    const questions =
      response.data.candidates[0].content.parts[0].text;

    res.json({ questions });

  } catch (error) {
    console.error(
      "Gemini REST Error:",
      error.response?.data || error.message
    );
    res.status(500).json({ msg: "Error generating questions" });
  }
});

module.exports = router;
