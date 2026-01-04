const fs = require("fs");
const Chunk = require("../models/Chunk");
const { ingestPDF } = require("../services/pdfIngestion.service");
const axios = require("axios");
const ingestBook = async (req, res) => {
  try {
    const { grade, subject } = req.body;

    if (!req.file || !grade || !subject) {
      return res.status(400).json({ error: "File, grade and subject are required" });
    }

    const filePath = req.file.path;
    const source = req.file.originalname;

    // 1️⃣ Remove old chunks (same grade + subject)
    await Chunk.deleteMany({ grade, subject });

    // 2️⃣ Ingest PDF (parse + chunk + store)
    const savedChunks = await ingestPDF({
      filePath,
      grade,
      subject,
      source,
    });

    // 3️⃣ Send chunks to Python AI service
    await axios.post("http://localhost:8001/embed", {
      chunks: savedChunks.map((c) => ({
        id: c._id.toString(),
        text: c.text,
        grade: c.grade,
        subject: c.subject,
      })),
    });

    return res.json({
      message: "Book uploaded and indexed successfully",
      chunksIndexed: savedChunks.length,
    });
  } catch (err) {
    console.error("Ingest error:", err.message);
    return res.status(500).json({ error: "Book ingestion failed" });
  }
};

const ingestNCERT = async (req, res) => {
  try {
    const { grade, subject, fileName } = req.body;

    if (!grade || !subject || !fileName) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const filePath = `data/ncert/${fileName}`;

    const count = await ingestPDF({
      filePath,
      grade,
      subject,
      source: fileName,
    });

    res.status(200).json({
      message: "PDF ingested successfully",
      chunksInserted: count,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "PDF ingestion failed" });
  }
};

module.exports = { ingestNCERT, ingestBook };
