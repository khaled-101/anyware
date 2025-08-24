import Course from "../models/Course.js";

// Get courses
export const getCourses = async (req, res) => {
  try {
    let courses;

    if (req.user.role === "admin") {
      courses = await Course.find().populate("instructor students");
    } else {
      // user يشوف الكورسات اللي هو مسجل فيها
      courses = await Course.find({ students: req.user.id }).populate("instructor");
    }

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving courses" });
  }
};

// Add new course (admin only)
export const createCourse = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { title, description, instructor } = req.body;

    const course = new Course({ title, description, instructor });
    await course.save();

    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: "Error creating course" });
  }
};
