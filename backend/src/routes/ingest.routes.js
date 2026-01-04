const express = require("express");
const router = express.Router();
const { ingestNCERT } = require("../controllers/ingest.controller");

const upload = require("../middlewares/upload");
const { ingestBook } = require("../controllers/ingest.controller");

router.post("/book", upload.single("file"), ingestBook);
router.post("/", ingestNCERT);

module.exports = router;
