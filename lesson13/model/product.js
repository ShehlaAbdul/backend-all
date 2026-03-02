const mongoose = require("mongoose");
const { Schema } = require("mongoose");

const productSchema = new Schema({
    title: String, 
    price:Number,
    description:String,
});
 
module.exports = { productSchema };