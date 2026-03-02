const connectdb = require("./config/connectdb");
const express = require("express");
const { productRouter } = require("./routers/product.router");
const { categoryRouter } = require("./routers/category.router");
const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("product page !");
});

app.use("/products", productRouter);
app.use("/categories", categoryRouter);

connectdb()
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
