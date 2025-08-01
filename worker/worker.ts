import mongoose from "mongoose";
import { jobQueue } from "../backend/utils/queue";
import { simulateScan } from "../backend/utils/scanner";

mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/cyberxplore");

console.log("Worker started...");

const processQueue = async () => {
  if (jobQueue.length === 0) return;
  
  const fileId = jobQueue.shift();
  if (fileId) {
    console.log("Scanning file ID:", fileId);
    await simulateScan(fileId);
    console.log("Scan complete:", fileId);
  }
};

setInterval(processQueue, 3000);
