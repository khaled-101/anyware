import Announcement from "../models/Announcement.js";

// Get all announcements
export const getAnnouncements = async (req, res) => {
  try {
    // كل الناس (admin أو user) يشوفوا كل الإعلانات
    const announcements = await Announcement.find().sort({ createdAt: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving announcements" });
  }
};

// Create new announcement (admin only)
export const createAnnouncement = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { title, content } = req.body;
    const newAnnouncement = new Announcement({ title, content });
    await newAnnouncement.save();
    res.status(201).json(newAnnouncement);
  } catch (error) {
    res.status(500).json({ message: "Error creating announcement" });
  }
};
