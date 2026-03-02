
const getAllProduct = (req, res) => {
  res.status(200).json(productList);
};
const getProductById = (req, res) => {
  const productDetail = productList.find((p) => p.id == req.params.id);
  if (!productDetail) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.status(200).json(productDetail);
};
const createProduct = (req, res) => {
  const newProduct = req.body;
  productList.push(newProduct);
  res.status(201).json(newProduct);
}
const deleteProduct = (req, res) => {
  const productId = req.params.id;
  const index = productList.findIndex((p) => p.id == productId);
  if (index !== -1) {
    const deletedProduct = productList.splice(index, 1);
    res.status(200).json(deletedProduct[0]);
  }
}

module.exports = { getAllProduct, getProductById };