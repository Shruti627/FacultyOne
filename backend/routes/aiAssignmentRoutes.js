const express = require("express");
const Groq = require("groq-sdk");

const router = express.Router();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

router.post("/generate-assignment", async (req, res) => {
  const { topic, difficulty, type } = req.body;

  if (!topic || !difficulty || !type) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  try {
   const prompt = `
You are an experienced university professor.

Generate an academic assignment on the topic: "${topic}"

Difficulty: ${difficulty}
Assignment Type: ${type}

STRICT REQUIREMENTS:
- Generate EXACTLY 5 questions
- Each question must be worth EXACTLY 5 marks
- Each question must be SHORT (10–15 words only)
- Questions must be plagiarism-safe and original
- Questions must be practical or real-world oriented

The assignment MUST include:
1. Assignment Title
2. Learning Objectives (3–5 bullet points)
3. Assignment Description
4. Questions section:
   - List questions as Q1–Q5
   - Mention "(5 Marks)" after each question
5. Submission Instructions
6. Evaluation Criteria (Total: 25 Marks)

Format the output clearly using headings and bullet points.
Do NOT include extra explanations inside questions.
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
    });

    res.json({
      assignment: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("AI Assignment Error:", error);
    res.status(500).json({ msg: "Failed to generate assignment" });
  }
});

module.exports = router;
