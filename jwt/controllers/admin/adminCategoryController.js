//todo
// adminCategoryController
// createCategory
// updateCategory
// deleteCategory
// getCategories


const slugify = require("slugify");
const crypto = require("crypto");
const { Category } = require("../../models/categoryModel");

const createCategory = async (req, res) => {
   try {
     const category = new Category(req.body);
     category.productId =
       slugify(req.body.title, { lower: true, strict: true }) +
       "-" +
       crypto.randomUUID().slice(0, 6);
     const result = await category.save();
     res.status(201).json(result);
   } catch (error) {
     if (error.code === 11000) {
       return res.status(400).json({ message: "Category already exists" });
     }
     res.status(500).json({ message: error.message });
   }
    
}
const updateCategory = async (req, res) => {
    try {
      const updated = await Category.findOneAndUpdate(
        { productId: req.params.id },
        req.body,
        { new: true },
      );

      if (!updated) {
        return res.status(404).json({ message: "Category not found" });
      }

      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
 };
const deleteCategory = async (req, res) => { try {
  const deleted = await Category.findOneAndDelete({
    productId: req.params.id,
  });

  if (!deleted) {
    return res.status(404).json({ message: "Category not found" });
  }

  res.json({ message: "Category deleted successfully" });
} catch (error) {
  res.status(500).json({ message: error.message });
}};
const getOneCategory = async (req, res) => { 
    try {
      const category = await Category.findOne({
        productId: req.params.id,
      }).populate("parent");

      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }

      res.json(category);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
};
const getAllCategory = async (req, res) => {
    ;
    try {
        const categories = await Category.find().populate('parent');
        res.json({
            count: categories.length,
            data: categories,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports={createCategory,updateCategory,getOneCategory,getAllCategory,deleteCategory}


