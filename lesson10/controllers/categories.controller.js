const { products } = require("../db/products.js");

// Bütün category-lər (id + name)
const getCategories = (req, res) => {
  const uniqueNames = [
    ...new Set(products.map((p) => p.category.trim().toLowerCase())),
  ];
  const categories = uniqueNames.map((name, index) => ({
    id: index + 1,
    name,
  }));
  res.status(200).json(categories);
};

// Category-yə görə product-lar
const getProductsByCategory = (req, res) => {
  const category = req.params.category.toLowerCase();

  const filteredProducts = products.filter(
    (p) => p.category.trim().toLowerCase() === category
  );

  if (filteredProducts.length === 0) {
    return res
      .status(404)
      .json({ message: "No products found in this category" });
  }

  res.status(200).json(filteredProducts);
};

const updateCategoryById = (req, res) => {
  const id = parseInt(req.params.id);
  const { newName } = req.body;

  if (!newName || !newName.trim()) {
    return res.status(400).json({ message: "New category name is required" });
  }

  const formattedNewName = newName.trim().toLowerCase();

  const uniqueNames = [
    ...new Set(products.map((p) => p.category.trim().toLowerCase())),
  ];

  if (id < 1 || id > uniqueNames.length) {
    return res.status(404).json({ message: "Category not found" });
  }

  if (uniqueNames.includes(formattedNewName)) {
    return res.status(400).json({ message: "Category already exists" });
  }

  const oldName = uniqueNames[id - 1];

  products.forEach((p) => {
    if (p.category.trim().toLowerCase() === oldName) {
      p.category = formattedNewName;
    }
  });

  res.status(200).json({
    message: `Category "${oldName}" updated to "${formattedNewName}"`,
  });
};


const deleteCategoryById = (req, res) => {
  const id = parseInt(req.params.id);
  const uniqueNames = [...new Set(products.map((p) => p.category))];

  if (id < 1 || id > uniqueNames.length) {
    return res.status(404).json({ message: "Category not found" });
  }

  const categoryToDelete = uniqueNames[id - 1];

  for (let i = products.length - 1; i >= 0; i--) {
    if (products[i].category === categoryToDelete) {
      products.splice(i, 1);
    }
  }

  res
    .status(200)
    .json({
      message: `Category "${categoryToDelete}" and its products deleted`,
    });
};

module.exports = {
  getCategories,
  getProductsByCategory,
  updateCategoryById,
  deleteCategoryById,
};
