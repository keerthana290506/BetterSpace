const express = require("express");

const router = express.Router();

const {
  generateEstimate,
} = require(
  "../controller/estimateController"
);

router.post(
  "/estimate",
  generateEstimate
);

module.exports = router;