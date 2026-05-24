const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded or invalid file type",
      });
    }

    res.status(200).json({
      success: true,
      image: req.file.filename,
      imagePath: `/uploads/room-images/${req.file.filename}`,
      roomType: "Bedroom",
      condition: "Good",
      suggestedTheme: "Modern Minimal",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Upload Failed",
    });
  }
};