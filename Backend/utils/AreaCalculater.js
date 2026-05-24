const calculateArea = (
  length,
  width,
  height
) => {
  return (
    2 *
    (length * height +
      width * height)
  );
};

module.exports = calculateArea;