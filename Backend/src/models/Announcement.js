import mongoose from "mongoose";

const AnnouncementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
}, { timestamps: true }); // timestamps = createdAt + updatedAt

export default mongoose.model("Announcement", AnnouncementSchema);