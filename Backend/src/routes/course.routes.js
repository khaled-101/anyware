import express from "express";
import { getCourses, createCourse } from "../controllers/course.controller.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Get courses for the user
router.get("/", requireAuth, getCourses);

// Create new course (admin only)
router.post("/", requireAuth, createCourse);

export default router;
