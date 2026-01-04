const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },

    grade: Number,
    subject: String,

    citations: [
      {
        ref: Number,
        source: String,
        chapter: String,
      },
    ],

    feedback: {
      type: String,
      enum: ["positive", "negative"],
      required: true,
    },

    comment: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Feedback", feedbackSchema);
