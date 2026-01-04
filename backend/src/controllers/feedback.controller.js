const Feedback = require("../models/feedback.model");

const submitFeedback = async (req, res) => {
  try {
    const {
      question,
      answer,
      grade,
      subject,
      citations,
      feedback,
      comment,
    } = req.body;

    if (!question || !answer || !feedback) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    await Feedback.create({
      question,
      answer,
      grade,
      subject,
      citations,
      feedback,
      comment,
    });

    res.json({ message: "Feedback recorded" });
  } catch (err) {
    console.error("Feedback error:", err.message);
    res.status(500).json({ error: "Failed to store feedback" });
  }
};

module.exports = { submitFeedback };
