const express = require("express");
const { getCategories, getCategoryById, getCategoriesByCode, createCategory, updateCategory, deleteCategory } = require("../controllers/category.controller");


const categoryRouter = express.Router();
categoryRouter.get("/code/:code", getCategoriesByCode);
categoryRouter.get("/", getCategories);
categoryRouter.get("/:id", getCategoryById);
categoryRouter.post("/", createCategory);
categoryRouter.put("/:id", updateCategory);
categoryRouter.delete("/:id", deleteCategory);



module.exports = {
    categoryRouter
}