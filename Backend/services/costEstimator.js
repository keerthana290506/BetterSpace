const estimateCost = (area) => {
  const paintCost = area * 25;

  const laborCost = area * 15;

  const materialCost = area * 10;

  return {
    paintCost,
    laborCost,
    materialCost,

    total:
      paintCost +
      laborCost +
      materialCost,
  };
};

module.exports = estimateCost;