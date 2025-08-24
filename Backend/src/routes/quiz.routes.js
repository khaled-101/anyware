import express from "express";
import { getQuizzes, submitQuiz } from "../controllers/quiz.controller.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = express.Router();

// List quizzes
router.get("/", requireAuth, getQuizzes);

// Submit answer
router.post("/submit", requireAuth, submitQuiz);

export default router;
