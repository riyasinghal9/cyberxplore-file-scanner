import { Router } from "express";
import { File } from "../utils/db";
import { jobQueue } from "../utils/queue";
import path from "path";
import fs from "fs";

const router = Router();

router.post("/", async (req, res) => {
  if (!req.files || !req.files.file) {
    return res.status(400).send("No file uploaded.");
  }

  const uploadedFile = req.files.file as any;
  const allowedTypes = [".pdf", ".docx", ".jpg", ".png"];
  const ext = path.extname(uploadedFile.name).toLowerCase();

  if (!allowedTypes.includes(ext)) {
    return res.status(400).send("Unsupported file type.");
  }

  if (uploadedFile.size > 5 * 1024 * 1024) {
    return res.status(400).send("File too large.");
  }

  const uploadPath = path.join(__dirname, "..", "uploads", uploadedFile.name);
  await uploadedFile.mv(uploadPath);

  const newFile = await File.create({
    filename: uploadedFile.name,
    path: "/uploads/" + uploadedFile.name,
    status: "pending",
    uploadedAt: new Date(),
    scannedAt: null,
    result: null,
  });

  jobQueue.push(newFile._id.toString());
  res.json({ message: "File uploaded and scan enqueued." });
});

export default router;
