const { products } = require("../db/products.js");

const getProducts = (req, res) => {
  res.json(products);
};

const getProductById = (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((i) => i.id == id);
  if (!product) {
    res.status(404).json({ message: "not found" });
    return;
  }
  res.status(200).json(product);
};
const getProductByCount = (req, res) => {
  const maxCount = parseInt(req.query.max);
  if (isNaN(maxCount)) {
    return res
      .status(400)
      .json({ message: "Please enter max count" });
  }
  const filteredProducts = products.filter((p) => p.count <= maxCount);
  if (filteredProducts.length === 0) {
    return res
      .status(404)
      .json({ message: " products dont found in this count" });
  }

  res.status(200).json(filteredProducts);
};

const createProduct = (req, res) => {
  const { name, price, category, rating, count } = req.body;
  if (
    name === undefined ||
    price === undefined ||
    category === undefined ||
    rating === undefined ||
    count === undefined
  ) {
    return res.status(400).json({
      message: "Name, price, category, rating, and count are required",
    });
  }
  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price,
    category,
    rating,
    count,
  };  
  products.push(newProduct);

  res.status(201).json(newProduct);
};
const updateProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price, category, rating, count } = req.body;

  const product = products.find((i) => i.id === id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (category !== undefined) product.category = category;
  if (rating !== undefined) product.rating = rating;
  if (count !== undefined) product.count = count;

  res.status(200).json(product);
};
const deleteProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex((i) => i.id == id);
  if (index === -1) {
   return  res.status(404).json({ message: "not found" });
  }
  products.splice(index, 1);
  res.status(200).json({ message: "Product deleted successfully" });
};

module.exports = {
  getProductById,
  getProducts,
  createProduct,
  updateProduct,
    deleteProduct,
  getProductByCount
};
