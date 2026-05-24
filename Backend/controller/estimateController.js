const products = require("../data/products");

const generateEstimate = async (
  req,
  res
) => {
  try {
    const { analysis } = req.body;

    if (!analysis) {
      return res.status(400).json({
        success: false,
        message: "Analysis required",
      });
    }

    let paintCost = 5000;
    let laborCost = 3000;
    let materialCost = 4000;

    // Smart estimate logic
    if (
      analysis.wallDamage === "Minor"
    ) {
      materialCost += 2000;
    }

    if (
      analysis.condition === "Poor"
    ) {
      laborCost += 5000;
    }

    const totalCost =
      paintCost +
      laborCost +
      materialCost;

    return res.json({
      success: true,
      estimate: {
        paintCost,
        laborCost,
        materialCost,
        totalCost,
      },
      products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Estimate Failed",
    });
  }
};

module.exports = {
  generateEstimate,
};