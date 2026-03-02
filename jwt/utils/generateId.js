const crypto = require("crypto");
const slugify = require("slugify");

const generateProductId = (title) => {
  const slug = slugify(title, { lower: true, strict: true });
  const random = crypto.randomUUID().slice(0, 8); 
  return `${slug}-${random}`;
};

module.exports = {
  generateProductId,
};
