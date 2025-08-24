import Grade from "../models/Grade.js";

export const getGrades = async (req, res) => {
  try {
    let grades;

    if (req.user.role === "admin") {
      grades = await Grade.find().populate("student course quiz");
    } else {
      grades = await Grade.find({ student: req.user.id }).populate("course quiz");
    }

    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving grades" });
  }
};
