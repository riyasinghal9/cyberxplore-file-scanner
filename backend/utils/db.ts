import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
  filename: String,
  path: String,
  status: String,
  uploadedAt: Date,
  scannedAt: Date,
  result: String,
});

export const File = mongoose.model("File", fileSchema);
