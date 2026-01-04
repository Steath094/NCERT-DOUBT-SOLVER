const { retrieveChunks } = require("../services/retrieval.service");

const testRetrieval = async (req, res) => {
  try {
    const { query, grade, subject } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const chunks = await retrieveChunks({
      query,
      grade,
      subject: subject.toLowerCase(),
    });

    res.json({
      count: chunks.length,
      chunks,
    });
  } catch (err) {
    console.error("Retrieval error:", err.message);
    res.status(500).json({ error: "Retrieval failed" });
  }
};

module.exports = { testRetrieval };
