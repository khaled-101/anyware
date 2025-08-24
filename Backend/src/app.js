import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";



import authRoutes from "./routes/auth.routes.js";
import announcementRoutes from "./routes/announcement.routes.js";
import quizRoutes from "./routes/quiz.routes.js";
import courseRoutes from "./routes/course.routes.js";
import gradeRoutes from "./routes/grade.routes.js";

dotenv.config({ path: path.resolve('../.env') });

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/grades", gradeRoutes);

// DB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ DB connection error:", err));

export default app;
