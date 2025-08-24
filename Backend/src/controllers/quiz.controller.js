import Quiz from "../models/Quiz.js";
import Grade from "../models/Grade.js";

// Get quizzes
export const getQuizzes = async (req, res) => {
  try {
    let quizzes;

    if (req.user.role === "admin") {
      // Admin يشوف كل الكويزات
      quizzes = await Quiz.find();
    } else {
      // User يشوف كل الكويزات، لكن ممكن نخصص لاحقًا حسب الكورس
      quizzes = await Quiz.find();
    }

    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving quizzes" });
  }
};

// Submit answer
export const submitQuiz = async (req, res) => {
  try {
    const { quizId, answer } = req.body;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    const isCorrect = quiz.answer === answer ? 1 : 0;

    // Save grade
    const grade = new Grade({
      student: req.user.id,
      quiz: quiz._id,
      score: isCorrect * 100
    });

    await grade.save();

    res.json({ message: "Quiz submitted", correct: !!isCorrect, score: grade.score });
  } catch (error) {
    res.status(500).json({ message: "Error submitting quiz" });
  }
};
    