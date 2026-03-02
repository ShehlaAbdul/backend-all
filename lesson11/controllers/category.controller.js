const { categories } = require("../db/categories.js");

const getCategories = (req, res) => {
    res.json(categories);
}

const getCategoryById = (req, res) => {
    const id = parseInt(req.params.id);
    const category = categories.find((c) => c.id === id);
    if (!category) {
        return res.status(404).json({ message: "Not found" });
    }
    res.json(category);
}
const getCategoriesByCode = (req, res) => {
    const code = req.params.code;
    const category = categories.find((c) => c.code === code);
    if (!category) {
        return res.status(404).json({ message: "Not found" });
    }
    res.json(category);
}
const createCategory = (req, res) => {
  const { name, code } = req.body;

  if (!name || !code) {
    return res.status(400).json({ message: "Name and code are required" });
  }

  const exists = categories.find((c) => c.code === code);
  if (exists) {
    return res.status(409).json({ message: "Category code already exists" });
  }

  const newCategory = {
    id: categories.length ? categories[categories.length - 1].id + 1 : 1,
    name,
    code,
  };

  categories.push(newCategory);

  res.status(201).json({
    message: "Category created successfully",
    category: newCategory,
  });
};

const updateCategory = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, code } = req.body;
    const category = categories.find((c) => c.id === id); 
    if (!category) {
        return res.status(404).json({ message: "Not found" });
    }
    if (name) category.name = name;
    if (code) category.code = code
    res.json(category);

}
const deleteCategory = (req, res) => {
    const id = parseInt(req.params.id);
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Not found" });
    }
    categories.splice(index, 1);
    res.json({ message: "Category deleted successfully" });
}


module.exports = {
  getCategories,
  getCategoryById,
    getCategoriesByCode,
    createCategory,
    updateCategory,
    deleteCategory
};