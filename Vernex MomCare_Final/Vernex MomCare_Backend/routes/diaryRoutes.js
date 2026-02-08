const express = require("express");
const DiaryEntry = require("../models/DiaryEntry");

const router = express.Router();

// Get entry for a date
router.get("/", async (req, res) => {
  try {
    const { userId, date } = req.query;
    if (!userId) return res.status(400).json({ error: "User ID required" });
    if (!date) return res.status(400).json({ error: "Date required" });

    const entry = await DiaryEntry.findOne({ userId, date }).lean();
    res.json({ entry: entry || null });
  } catch (err) {
    console.error("Diary fetch error:", err);
    res.status(500).json({ error: "Failed to fetch diary entry" });
  }
});

// Create or update entry
router.post("/upsert", async (req, res) => {
  try {
    const { userId, date, text, mood, imageData } = req.body;
    if (!userId) return res.status(400).json({ error: "User ID required" });
    if (!date) return res.status(400).json({ error: "Date required" });

    const update = {
      text: text || "",
      mood: mood || undefined,
      imageData: imageData || "",
    };

    const entry = await DiaryEntry.findOneAndUpdate(
      { userId, date },
      { $set: update },
      { new: true, upsert: true }
    );

    res.json({ entry });
  } catch (err) {
    console.error("Diary upsert error:", err);
    res.status(500).json({ error: "Failed to save diary entry" });
  }
});

module.exports = router;
