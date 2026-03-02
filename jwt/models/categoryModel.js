// Category;

// name;
const mongoose = require("mongoose");
const Joi = require("joi");

const categorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    productId: {
      type: String,
      unique: true,
      required:true
    },
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
  },
  { timestamps: true },
);
const validateCategory = (category) => {
  const schema = Joi.object({
    title: Joi.string().trim().min(2).max(200).required().messages({
      "string.empty": "Title is required",
      "string.min": "Title must be at least 2 characters",
    }),
    parent: Joi.string().optional().allow(null, ""),
  });

  return schema.validate(category, { abortEarly: false });
};

const Category = mongoose.model("Category", categorySchema);

module.exports = {
  Category,
  validateCategory
};
