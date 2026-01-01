const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  bookName: {
    type: String,
    required: true,
    trim: true
  },
  authorName: {
    type: String,
    required: true,
    trim: true
  },
  isbnNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  publicationYear: {
    type: Number,
    required: true,
    min: 1000,
    max: new Date().getFullYear()
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Book', BookSchema);
