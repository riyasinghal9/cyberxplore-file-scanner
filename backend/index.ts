import express from "express";
import mongoose from "mongoose";
import fileUpload from "express-fileupload";
import cors from "cors";
import path from "path";
import uploadRouter from "./routes/upload";
import { File } from "./utils/db";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(fileUpload());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/cyberxplore");

app.use("/upload", uploadRouter);

app.get("/files", async (_, res) => {
  const files = await File.find().sort({ uploadedAt: -1 });
  res.json(files);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
