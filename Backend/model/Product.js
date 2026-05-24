const mongoose = require("mongoose");

const productSchema =
  mongoose.Schema({
    name: String,

    price: Number,

    category: String,

    link: String,
  });

module.exports = mongoose.model(
  "Product",
  productSchema
);