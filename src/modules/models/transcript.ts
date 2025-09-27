import mongoose from "mongoose";

export type TranscriptType = mongoose.Document & {
  audioUrl: string;
  transcription: string;
  source: "azure" | "google" | "whisper";
  createdAt: Date;
};

const transcriptSchema = new mongoose.Schema({
  audioUrl: { type: String, required: true },
  transcription: { type: String, required: true },
  source: { type: String, required: true },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
// add indexes
transcriptSchema.index({ createdAt: 1 });
transcriptSchema.index({ transcription: "text" });

const Transcript = mongoose.model("Transcript", transcriptSchema);

export default Transcript;
