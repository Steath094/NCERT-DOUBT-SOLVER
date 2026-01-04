const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");
const ingestRoutes = require("./routes/ingest.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/retrieval", require("./routes/retrieval.routes"));
app.use("/api/chat", require("./routes/chat.routes"));
app.use("/api/feedback", require("./routes/feedback.routes"));
app.use("/api/ingest", require("./routes/ingest.routes"));
module.exports = app;
