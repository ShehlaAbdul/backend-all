const express = require("express");
const { getCategories, getProductsByCategory, updateCategoryById, deleteCategoryById } = require("../controllers/categories.controller.js");
// const {
//   getCategories,
//   getProductsByCategory,
//   updateCategoryById,
//   deleteCategoryById,
// } = require("../controllers/categories.controller.js");

const categoriesRouter = express.Router();

categoriesRouter.get("/", getCategories);
categoriesRouter.get("/:category/products", getProductsByCategory);
categoriesRouter.put("/:id", updateCategoryById);
categoriesRouter.delete("/:id", deleteCategoryById);

module.exports = { categoriesRouter };
