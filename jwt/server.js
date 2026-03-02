const express = require('express');
const dotenv = require('dotenv');
const connectdb = require("./config/connectdb");
const cors = require('cors');
dotenv.config();

const app = express();


//!middilware start
app.use(express.json())
app.use(cors());
//!middleware end

const adminCategoryRoute = require('./routers/admin/categoryRoute.js');
const clientCategoryRoute = require("./routers/client/categoryRoute.js");

app.use("/category", clientCategoryRoute);
app.use("/admin/category", adminCategoryRoute);


console.log("salam");
const port= process.env.PORT
connectdb();

app.listen(port, () => {
    console.log(`app listen to ${port} port `);
})