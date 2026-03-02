



app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.put("/:id", async (req, res) => {
   try {
     const updatedProduct = await Product.findByIdAndUpdate(
       req.params.id,
       req.body,
       { new: true, runValidators: true }, 
     );
     if (!updatedProduct)
       return res.status(404).json({ message: "Məhsul tapılmadı" });
     res.json(updatedProduct);
   } catch (err) {
     res.status(400).json({ error: err.message });
   }
})
app.delete("/:id", async (req, res) => {
    try {
      const deleteProduct = await Product.findByIdAndDelete(req.params.id);
      if (!deleteProduct) {
        res.status(200).json(" mehsul tapilmadi");
      }
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
})
app.listen(3000, () => {
  console.log("Server 3000 portda işləyir");
});
