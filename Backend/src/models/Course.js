import mongoose from "mongoose";

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  startDate: { type: Date },
  endDate: { type: Date }
}, { timestamps: true });

export default mongoose.model("Course", CourseSchema);
