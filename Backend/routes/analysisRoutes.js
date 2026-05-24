const express = require("express");

const router = express.Router();

const {
  analyzeImage,
} = require(
  "../controller/analysisController"
);

router.get(
  "/analyze",
  analyzeImage
);

module.exports = router;