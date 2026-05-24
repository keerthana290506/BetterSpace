const analyzeImage = async (
  req,
  res
) => {
  try {
    res.status(200).json({
      success: true,

      analysis: {
        roomType: "Bedroom",
        condition: "Good",
        wallDamage: "Minor",
        brightness: "Medium",
      },

      recommendations: {
        theme: "Modern Minimal",

        colors: [
          "White",
          "Gray",
          "Beige",
        ],
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Analysis Failed",
    });
  }
};

module.exports = {
  analyzeImage,
};