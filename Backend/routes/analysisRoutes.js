const express = require("express");
const router = express.Router();

const { analyzeImage } = require("../controller/analysisController");

// ✅ CHANGE GET → POST
router.post("/analyze", analyzeImage);

module.exports = router;