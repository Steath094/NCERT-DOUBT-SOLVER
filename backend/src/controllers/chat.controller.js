const { retrieveChunks } = require("../services/retrieval.service");
const { generateAnswer } = require("../services/gemini.service");

const chat = async (req, res) => {
  try {
    const { question, grade, subject } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    // 1️⃣ Retrieve NCERT chunks
    const chunks = await retrieveChunks({
      query: question,
      grade,
      subject,
    });

    // 2️⃣ Fallback if nothing relevant
    if (!chunks.length) {
      return res.json({
        answer: "I don't know based on NCERT textbooks.",
        citations: [],
      });
    }

    // 3️⃣ Generate grounded answer
    const answer = await generateAnswer({ question, chunks });

    const citations = chunks.map((c, idx) => ({
        ref: idx + 1,
        grade: c.grade,
        subject: c.subject,
        chapter: c.chapter,
        source: c.source,
    }));


    const MAX_CHARS = 600;
    let finalAnswer = answer;
    if (answer.length > MAX_CHARS) {
      finalAnswer = answer.slice(0, MAX_CHARS) + "...";
    }

    res.json({ answer: finalAnswer, citations });
  } catch (err) {
    console.error("Chat error:", err.message);
    res.status(500).json({ error: "Chat failed" });
  }
};

module.exports = { chat };
