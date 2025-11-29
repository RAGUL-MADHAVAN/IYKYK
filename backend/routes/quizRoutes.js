import express from "express";
import Quiz from "../models/Quiz.js";
import Question from "../models/Questions.js";

const router = express.Router();

// Fetch quiz by subject (Data Structures)
router.get("/subject/:subject", async (req, res) => {
  try {
    const quiz = await Quiz.find({ subject: req.params.subject });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Fetch questions for a specific level
router.get("/:quizId/level/:level", async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId);
    const questionIds = quiz.levels[req.params.level];

    const questions = await Question.find({
      _id: { $in: questionIds }
    });

    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
