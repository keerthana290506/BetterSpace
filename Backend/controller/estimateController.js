const products = require("../data/products");

const generateEstimate = async (
  req,
  res
) => {
  try {
    const { length, width, height } =
      req.body;

    const area =
      2 *
      (length * height +
        width * height);

    const paintCost = area * 25;

    const laborCost = area * 15;

    const materialCost = area * 10;

    const totalCost =
      paintCost +
      laborCost +
      materialCost;

    res.json({
      success: true,
      area,
      paintCost,
      laborCost,
      materialCost,
      totalCost,
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Estimate Failed",
    });
  }
};

module.exports = {
  generateEstimate,
};