const mongoose = require("mongoose");
const { Schema } = mongoose;

const productSchema = new Schema({
  title: String, 
  price: Number,
  desc: String,
  category: String,
});

module.exports = mongoose.model("Product", productSchema);
