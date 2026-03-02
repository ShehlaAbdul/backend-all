const mongoose = require("mongoose");
const Joi = require("joi");

/*
  Book Model
  title
  description
  price
  condition
  images
  category (ref)
  city (ref)
  language (ref)
  owner (ref User)
  views
*/

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    productId: {
      type: String,
      unique: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },
    condition: {
      type: String,
      enum: ["new", "used"],
      default: "used",
    },

    images: [
      {
        type: String,
        trim: true,
      },
    ],

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "City",
      required: true,
    },

    language: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Language",
      required: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

/* Joi Validation */
const validateBook = (book) => {
  const schema = Joi.object({
    title: Joi.string().trim().min(2).max(200).required().messages({
      "string.empty": "Title is required",
      "string.min": "Title must be at least 2 characters",
    }),
    productId: Joi.string().trim().required().messages({
      "string.empty": "Product ID is required",
    }),

    description: Joi.string().trim().min(5).required().messages({
      "string.empty": "Description is required",
    }),

    price: Joi.number().min(0).required().messages({
      "number.base": "Price must be a number",
      "number.min": "Price cannot be negative",
    }),

    condition: Joi.string().valid("new", "used").optional(),

    images: Joi.array().items(Joi.string().uri()).optional(),

    category: Joi.string().required().messages({
      "string.empty": "Category is required",
    }),

    city: Joi.string().required().messages({
      "string.empty": "City is required",
    }),

    language: Joi.string().required().messages({
      "string.empty": "Language is required",
    }),
  });

  return schema.validate(book, { abortEarly: false });
};

const Book = mongoose.model("Book", bookSchema);

module.exports = {
  Book,
  validateBook,
};
