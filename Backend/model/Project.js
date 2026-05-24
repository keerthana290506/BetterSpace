const mongoose = require("mongoose");

const projectSchema =
  mongoose.Schema({
    roomType: String,

    estimatedCost: Number,

    theme: String,

    image: String,
  });

module.exports = mongoose.model(
  "Project",
  projectSchema
);