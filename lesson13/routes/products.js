const express = require('express');
const { getProductById, getAllProduct } = require('../controller/product');
const route = express.Router();


route.get("/:id",getProductById);
route.get("/", getAllProduct);


module.exports = route;