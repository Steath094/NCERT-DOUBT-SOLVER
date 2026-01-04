const fs = require("fs");
const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.js");
const Chunk = require("../models/Chunk");

const CHUNK_SIZE = 800;
const CHUNK_OVERLAP = 100;

const ingestPDF = async ({ filePath, grade, subject, source }) => {
  if (!fs.existsSync(filePath)) {
    throw new Error("PDF file not found");
  }

  const data = new Uint8Array(fs.readFileSync(filePath));
  const pdf = await pdfjsLib.getDocument({ data }).promise;

  let fullText = "";

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const pageText = content.items.map(item => item.str).join(" ");
    fullText += " " + pageText;
  }

  fullText = fullText.replace(/\s+/g, " ").trim();

  const chunks = [];
  let start = 0;

  while (start < fullText.length) {
    const end = start + CHUNK_SIZE;
    const chunkText = fullText.slice(start, end);

    chunks.push({
      text: chunkText,
      grade,
      subject,
      chapter: "UNKNOWN",
      page: 0,
      source,
    });

    start += CHUNK_SIZE - CHUNK_OVERLAP;
  }

  await Chunk.insertMany(chunks);
  const savedChunks = await Chunk.find({
  grade,
  subject,
  source,
});

return savedChunks;
};

module.exports = { ingestPDF };
