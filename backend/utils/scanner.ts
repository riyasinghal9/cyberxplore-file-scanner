import { File } from "./db";

export const simulateScan = async (fileId: string) => {
  const file = await File.findById(fileId);
  if (!file) return;

  const keywords = ["rm -rf", "eval", "bitcoin"];
  const fileContent = file.filename?.toLowerCase() || "";


  const isInfected = keywords.some(k => fileContent.includes(k));
  await new Promise(r => setTimeout(r, 2000 + Math.random() * 3000));

  file.status = "scanned";
  file.result = isInfected ? "infected" : "clean";
  file.scannedAt = new Date();
  await file.save();
};
