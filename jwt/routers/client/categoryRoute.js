const express = require('express');
const { getAllCategory, getOneCategory} = require('../../controllers/admin/adminCategoryController');
const route = express.Router()



route.get('/', getAllCategory);
route.get('/:id', getOneCategory);

module.exports = route;
