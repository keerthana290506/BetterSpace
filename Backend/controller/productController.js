const products = require("../data/products");

const getProducts = async (
  req,
  res
) => {
  try {
    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Products Failed",
    });
  }
};

module.exports = {
  getProducts,
};