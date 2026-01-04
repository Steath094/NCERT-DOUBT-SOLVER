const { ingestPDF } = require("../services/pdfIngestion.service");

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

module.exports = { ingestNCERT };
