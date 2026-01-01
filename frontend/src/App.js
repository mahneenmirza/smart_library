import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [bookName, setBookName] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [isbnNumber, setIsbnNumber] = useState('');
  const [publicationYear, setPublicationYear] = useState('');
  const [books, setBooks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    axios.get('http://localhost:5000/api/books')
      .then(res => {
        setBooks(res.data);
        setErrorMessage('');
      })
      .catch(err => {
        setErrorMessage('Error fetching books');
        console.log(err);
      });
  };

  const resetForm = () => {
    setBookName('');
    setAuthorName('');
    setIsbnNumber('');
    setPublicationYear('');
    setEditingId(null);
  };

  const submitBook = () => {
    if (!bookName || !authorName || !isbnNumber || !publicationYear) {
      setErrorMessage('All fields are required');
      return;
    }

    const bookData = { bookName, authorName, isbnNumber, publicationYear: parseInt(publicationYear) };

    if (editingId) {
      // Update existing book
      axios.put(`http://localhost:5000/api/books/${editingId}`, bookData)
        .then(res => {
          setSuccessMessage('Book updated successfully');
          resetForm();
          fetchBooks();
          setTimeout(() => setSuccessMessage(''), 3000);
        })
        .catch(err => {
          setErrorMessage(err.response?.data?.error || 'Error updating book');
        });
    } else {
      // Add new book
      axios.post('http://localhost:5000/api/books', bookData)
        .then(res => {
          setSuccessMessage('Book added successfully');
          resetForm();
          fetchBooks();
          setTimeout(() => setSuccessMessage(''), 3000);
        })
        .catch(err => {
          setErrorMessage(err.response?.data?.error || 'Error adding book');
        });
    }
  };

  const deleteBook = (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      axios.delete(`http://localhost:5000/api/books/${id}`)
        .then(res => {
          setSuccessMessage('Book deleted successfully');
          fetchBooks();
          setTimeout(() => setSuccessMessage(''), 3000);
        })
        .catch(err => {
          setErrorMessage('Error deleting book');
          console.log(err);
        });
    }
  };

  const editBook = (book) => {
    setBookName(book.bookName);
    setAuthorName(book.authorName);
    setIsbnNumber(book.isbnNumber);
    setPublicationYear(book.publicationYear);
    setEditingId(book._id);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Smart Library System</h1>
        <p className="app-subtitle">Manage your book collection with ease</p>
      </header>

      <div className="main-content">
        {/* Form Section */}
        <div className="form-section">
          <div className="form-card">
            <h2>{editingId ? 'Edit Book' : 'Add New Book'}</h2>

            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}

            <div className="form-group">
              <label>Book Name *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter book name"
                value={bookName}
                onChange={(e) => setBookName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Author Name *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter author name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>ISBN Number *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter ISBN number"
                value={isbnNumber}
                onChange={(e) => setIsbnNumber(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Publication Year *</label>
              <input
                type="number"
                className="form-input"
                placeholder="Enter publication year"
                value={publicationYear}
                onChange={(e) => setPublicationYear(e.target.value)}
                min="1000"
                max={new Date().getFullYear()}
              />
            </div>

            <div className="button-group">
              <button className="btn btn-primary" onClick={submitBook}>
                {editingId ? 'Update Book' : 'Add Book'}
              </button>
              {editingId && (
                <button className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Books Display Section */}
        <div className="books-section">
          <h2>Library Catalog ({books.length} books)</h2>

          {books.length === 0 ? (
            <div className="empty-state">
              <p>No books added yet. Start by adding your first book!</p>
            </div>
          ) : (
            <div className="books-grid">
              {books.map((book) => (
                <div className="book-card" key={book._id}>
                  <div className="book-content">
                    <h3 className="book-title">{book.bookName}</h3>
                    <p className="book-author"><strong>Author:</strong> {book.authorName}</p>
                    <p className="book-isbn"><strong>ISBN:</strong> {book.isbnNumber}</p>
                    <p className="book-year"><strong>Year:</strong> {book.publicationYear}</p>
                  </div>
                  <div className="book-actions">
                    <button
                      className="btn btn-edit"
                      onClick={() => editBook(book)}
                      title="Edit book"
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => deleteBook(book._id)}
                      title="Delete book"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
