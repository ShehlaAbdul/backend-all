const express = require('express');
const connectdb = require("./config/connectdb");
const app = express();
const port = 3000;

app.use(express.json());

const homeRouter = require('./routes/home');
const productsRouter = require('./routes/products');
const contactRouter = require("./routes/contact");


app.use('/', homeRouter);
app.use('/products', productsRouter);
app.use('/contact', contactRouter);

connectdb();
app.listen(port,()=>{
    console.log(`Server started on port ${port}`);
})