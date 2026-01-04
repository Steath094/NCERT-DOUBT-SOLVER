const express = require("express");
const router = express.Router();
const { testRetrieval } = require("../controllers/retrieval.controller");

router.post("/test", testRetrieval);

module.exports = router;
