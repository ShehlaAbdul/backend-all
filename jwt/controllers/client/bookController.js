//todo
// bookController
// createBook
// getAllBooks
// getSingleBook
// updateBook
// deleteBook
// filterBooks
// searchBooks

const slugify = require("slugify");
const crypto = require("crypto");
const { Book } = require("../../models/bookModel");

// CREATE BOOK

// GET SINGLE BOOK
const getSingleBook = async (req, res) => {
  try {
    const book = await Book.findOne({ productId: req.params.id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    book.views += 1;
    await book.save();
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL BOOKS
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json({
      dataLength: books.length,
      data: books,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const createBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    book.productId =
      slugify(req.body.title, { lower: true, strict: true }) +
      "-" +
      crypto.randomUUID().slice(0, 8);

    const result = await book.save();
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// UPDATE BOOK
const updateBook = async (req, res) => {
  try {
    const updated = await Book.findOneAndUpdate(
      { productId: req.params.id },
      req.body,
      { new: true },
    );

    if (!updated) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE BOOK
const deleteBook = async (req, res) => {
  try {
    const deleted = await Book.findOneAndDelete({
      productId: req.params.id,
    });
    if (!deleted) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// FILTER BOOKS (example: by price or category)
const filterBooks = async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;

    const filter = {};

    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const books = await Book.find(filter);
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SEARCH BOOKS
const searchBooks = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) return res.json([]);

    const books = await Book.find({
      title: { $regex: q, $options: "i" },
    });

    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getSingleBook,
  updateBook,
  deleteBook,
  filterBooks,
  searchBooks,
};
