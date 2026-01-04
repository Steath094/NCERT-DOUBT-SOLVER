const axios = require("axios");
const Chunk = require("../models/Chunk");

const PYTHON_RETRIEVAL_URL = "http://localhost:8001/search";

async function retrieveChunks({ query, grade, subject, topK = 5 }) {
  const response = await axios.post(PYTHON_RETRIEVAL_URL, {
    query,
    grade,
    subject,
    top_k: topK,
  });

  const results = response.data.results || [];
  const MIN_SCORE = 0.6;

  const filtered = results.filter(r => r.score >= MIN_SCORE);

  if (!filtered.length) return [];

  const mongoIds = filtered.map(r => r.mongo_id);

  const chunks = await Chunk.find({
    _id: { $in: mongoIds },
  });

  return chunks;
}

module.exports = { retrieveChunks };
