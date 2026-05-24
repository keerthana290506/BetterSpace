const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");

router.post("/upload", upload.single("image"), (req, res) => {
  console.log("FILE:", req.file);

  res.json({
    success: true,
    image: req.file.filename,
    imagePath: `/uploads/room-images/${req.file.filename}`,
  });
});

module.exports = router;