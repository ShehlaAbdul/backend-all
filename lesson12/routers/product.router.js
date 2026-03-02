const express = require("express");
const {
  getProducts,
  getProductById,
  getProductByCategory,
  createProduct,
  deleteProduct,
  updateProduct,
} = require("../controllers/product.controller.js");

const productRouter = express.Router();

productRouter.get("/", getProducts);
productRouter.get("/:id", getProductById);
productRouter.get("/category/:categoryId", getProductByCategory);
productRouter.post("/", createProduct);
productRouter.put("/:id", updateProduct);
productRouter.delete("/:id", deleteProduct);

module.exports = {
  productRouter,
};
