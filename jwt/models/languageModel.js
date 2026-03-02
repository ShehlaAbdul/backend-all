//todo

// Language;

// name;
const mongoose = require("mongoose");

const languageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
  },
  { timestamps: true },
);

const Language = mongoose.model("Language", languageSchema);
module.exports = {
    Language
}