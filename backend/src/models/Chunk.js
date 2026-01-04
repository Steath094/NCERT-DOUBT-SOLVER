const mongoose = require("mongoose");

const chunkSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
    },
    grade: {
      type: Number,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    chapter: {
      type: String,
      required: true,
    },
    page: {
      type: Number,
      required: true,
    },
    source: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Chunk ||
  mongoose.model("Chunk", chunkSchema);

