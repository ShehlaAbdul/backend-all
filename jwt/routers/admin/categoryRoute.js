const express = require('express');
const { getAllCategory, getOneCategory, createCategory, updateCategory, deleteCategory } = require('../../controllers/admin/adminCategoryController');
const route = express.Router()



route.get('/', getAllCategory);
route.get('/:id', getOneCategory);
route.post('/', createCategory);
route.put('/:id', updateCategory);
route.delete('/:id', deleteCategory);

module.exports = route;
