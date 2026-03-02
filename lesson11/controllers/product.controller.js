const { products } = require("../db/products.js");
const {categories}=require("../db/categories.js")

const getProducts = (req, res) => {
  const result = products.map((p) => {
    const category = categories.find((c) => c.id === p.categoryId);
    return {
      ...p,
      category: category.name,
      categoryCode: category.code,
    };
  });

  res.json(result);
};

const getProductById = (req, res) => {
  const id = parseInt(req.params.id);

  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ message: "Not found" });
  }

  const category = categories.find((c) => c.id === product.categoryId);

  res.json({
    ...product,
    category: category.name,
    categoryCode: category.code,
  });
};
const getProductByCategory = (req, res) => {
  const categoryId = parseInt(req.params.categoryId);
  const result = products.filter((p) => p.categoryId === categoryId);
  res.json(result);
};

const createProduct = (req, res) => {
  const { name, price, category, categoryId, productCode } = req.body;
  if (!name || !price || !categoryId || !productCode) {
    return res.status(400).json({
      message: "Name, price, categoryId and productCode are required",
    });
  }
  const categoryExists = categories.find((c) => c.id === categoryId);
  if (!categoryExists) {
    return res.status(400).json({
      message: "Invalid categoryId",
    });
  }

  const exists = products.find((p) => p.productCode === productCode);
  if (exists) {
    return res.status(409).json({
      message: "Product code already exists",
    });
  }

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price,
    categoryId,
    productCode,
  };

  products.push(newProduct);

  return res.status(201).json({
    message: "Product created successfully",
    product: newProduct,
  });
};
const updateProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price, categoryId, productCode } = req.body;
    const product = products.find((i) => i.id === id);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (categoryId !== undefined) product.categoryId = categoryId;
    if (productCode !== undefined) product.productCode = productCode;
    res.status(200).json(product);
};
const deleteProduct = (req, res) => {
    const id=parseInt(req.params.id);
    const index = products.findIndex((i) => i.id == id);
    if (index === -1) {
       return  res.status(404).json({ message: "not found" });
    }
    products.splice(index, 1);
res.status(200).json({ message: "Product deleted successfully" });
}

module.exports = {
    getProducts,
    getProductById, 
    createProduct,
    getProductByCategory,
    updateProduct,
    deleteProduct
};
