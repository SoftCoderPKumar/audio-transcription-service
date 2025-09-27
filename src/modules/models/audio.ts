import mongoose from "mongoose";

export type AudioType = mongoose.Document & {
  audioUrl: string;
  transcription: string;
  createdAt: Date;
};

const audioSchema = new mongoose.Schema({
  audioUrl: { type: String, required: true },
  transcription: { type: String, required: true },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
// add indexes
audioSchema.index({ createdAt: 1 });
audioSchema.index({ transcription: "text" });

const Audio = mongoose.model("Audio", audioSchema);

export default Audio;
