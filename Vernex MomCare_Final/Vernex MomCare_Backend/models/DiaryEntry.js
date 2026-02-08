const mongoose = require("mongoose");

const diaryEntrySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String, required: true }, // yyyy-mm-dd (local date)
    text: { type: String, default: "" },
    mood: { type: String, enum: ["happy", "calm", "tired", "sad"], default: undefined },
    imageData: { type: String, default: "" }, // base64 data URL
  },
  { timestamps: true }
);

diaryEntrySchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("DiaryEntry", diaryEntrySchema);
