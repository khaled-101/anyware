import express from "express";
import { getGrades } from "../controllers/grade.controller.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Get grades for logged-in user / all grades if admin
router.get("/", requireAuth, getGrades);

export default router;
