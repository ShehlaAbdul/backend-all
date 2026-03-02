const express = require("express");
const {getProducts, getProductById, deleteProduct, updateProduct,getProductByCount} =require("../controllers/products.controller.js")
const productRouter = express.Router();


productRouter.get("/", getProducts);  //c
productRouter.get("/:id", getProductById);//r
productRouter.get("/count", getProductByCount);
productRouter.put("/:id", updateProduct);//u
productRouter.delete("/:id", deleteProduct);//d



module.exports = {
    productRouter
}