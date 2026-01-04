const express = require("express");
const router = express.Router();
const { ingestNCERT } = require("../controllers/ingest.controller");

router.post("/", ingestNCERT);

module.exports = router;
