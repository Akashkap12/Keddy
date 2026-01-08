const mongoose = require('mongoose');
const FAQSchema = new mongoose.Schema({
  question: String,
  answer: String,
  tags: [String],
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FAQ', FAQSchema);
