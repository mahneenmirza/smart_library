const express = require('express');
const router = express.Router();
const Book = require('../models/Feedback');

router.post('/', async (req, res) => {
  try {
    const { bookName, authorName, isbnNumber, publicationYear } = req.body;

    // Validation
    if (!bookName || !authorName || !isbnNumber || !publicationYear) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const newBook = new Book({
      bookName,
      authorName,
      isbnNumber,
      publicationYear
    });

    await newBook.save();
    res.status(201).json(newBook);
  } catch (error) {
    console.error('Error saving book:', error);
    if (error.code === 11000) {
      return res.status(400).json({ error: 'ISBN number already exists' });
    }
    res.status(500).json({ error: error.message });
  }
});

// READ - Get all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    console.error('Mongo Fetch Error:', err);
    res.status(500).json({ error: 'Error fetching books' });
  }
});

// READ - Get single book
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (err) {
    console.error('Fetch Error:', err);
    res.status(500).json({ error: 'Error fetching book' });
  }
});

// UPDATE - Update a book
router.put('/:id', async (req, res) => {
  try {
    const { bookName, authorName, isbnNumber, publicationYear } = req.body;
    
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { bookName, authorName, isbnNumber, publicationYear },
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json(book);
  } catch (error) {
    console.error('Error updating book:', error);
    if (error.code === 11000) {
      return res.status(400).json({ error: 'ISBN number already exists' });
    }
    res.status(500).json({ error: error.message });
  }
});

// DELETE - Delete a book
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json({ message: 'Book deleted successfully', book });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
