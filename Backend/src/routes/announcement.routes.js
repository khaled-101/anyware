import express from "express";
import { getAnnouncements, createAnnouncement } from "../controllers/announcement.controller.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public (أي حد عامل login يقدر يشوف الإعلانات)
router.get("/", requireAuth, getAnnouncements);

// Admin بس يقدر يضيف إعلان
router.post("/", requireAuth, createAnnouncement);

export default router;
