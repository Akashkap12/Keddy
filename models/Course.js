const mongoose = require('mongoose');
const CourseSchema = new mongoose.Schema({
  title: String,
  board: String,
  grade: String,
  subjects: [String],
  fees: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Course', CourseSchema);
