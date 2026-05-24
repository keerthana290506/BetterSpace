const generateRecommendations =
  (roomType) => {
    if (roomType === "Bedroom") {
      return [
        "Use light shades",
        "Install warm lights",
      ];
    }

    return [
      "Use premium materials",
    ];
  };

module.exports =
  generateRecommendations;