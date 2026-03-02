const express = require('express');
const { productRouter } = require('./routers/products.router.js');
const { categoriesRouter } = require('./routers/categories.router.js');
const PORT = 3001;
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to my API!");
});

app.use("/products", productRouter);
app.use("/categories", categoriesRouter);



app.listen(PORT, () => {
  console.log(`Server running on http:/localhost:${PORT}`);
});