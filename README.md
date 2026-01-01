# Smart Library System

A full-stack web application for managing a smart library system where users can add, view, edit, and delete books with their details (Book Name, Author Name, ISBN Number, Publication Year). The data is stored in MongoDB and displayed in a responsive, modern UI built with React.

## Features

**Add Books** - Add new books with book name, author name, ISBN number, and publication year
**View Books** - Display all books in a responsive grid layout
**Edit Books** - Update book information
**Delete Books** - Remove books from the library
**Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
**Error Handling** - User-friendly error and success messages
**Modern UI** - Beautiful gradient design with smooth animations
**Data Persistence** - All data stored in MongoDB

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-Origin Resource Sharing

### Frontend
- **React.js** - UI library
- **Axios** - HTTP client
- **Bootstrap 5** - CSS framework
- **Custom CSS** - Modern styling with animations

## Project Structure

```
├── backend/
│   ├── models/
│   │   └── Feedback.js          (Book schema)
│   ├── routes/
│   │   └── feedbackRoutes.js    (Book API routes)
│   ├── server.js                (Express server)
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js               (Main component)
│   │   ├── App.css              (Styling)
│   │   └── index.js
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. The MongoDB connection string is already configured in `server.js`. Make sure you have access to the MongoDB Atlas cluster.

4. Start the server:
```bash
node server.js
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will open in your browser at `http://localhost:3000`

## API Endpoints

### POST `/api/books`
Add a new book to the library
- **Request body:**
```json
{
  "bookName": "The Great Gatsby",
  "authorName": "F. Scott Fitzgerald",
  "isbnNumber": "978-0-7432-7356-5",
  "publicationYear": 1925
}
```

### GET `/api/books`
Fetch all books from the library

### GET `/api/books/:id`
Fetch a specific book by ID

### PUT `/api/books/:id`
Update a book's information
- **Request body:** Same as POST

### DELETE `/api/books/:id`
Delete a book from the library

## Usage Guide

1. **Add a Book:**
   - Fill in all the required fields (Book Name, Author Name, ISBN Number, Publication Year)
   - Click "Add Book" button
   - The book will appear in the library catalog

2. **View Books:**
   - All added books are displayed in a grid format
   - Each card shows the complete book information

3. **Edit a Book:**
   - Click the "✏️ Edit" button on any book card
   - The form will populate with the book's data
   - Make your changes and click "Update Book"

4. **Delete a Book:**
   - Click the "🗑️ Delete" button on any book card
   - Confirm the deletion in the popup dialog
   - The book will be removed from the library

## Validation

- All fields are required
- ISBN numbers must be unique
- Publication year must be between 1000 and current year
- Form validation messages appear when required fields are empty

## Features Explained

### Responsive Design
- Desktop: 3-column book grid with sticky form
- Tablet: 2-column grid with adjusted spacing
- Mobile: Single column layout with adaptable form

### Animations
- Smooth slide-down animation for header
- Smooth slide-up animation for cards
- Hover effects on buttons and cards
- Alert messages fade in and out

### User Experience
- Real-time validation feedback
- Success and error messages
- Loading states
- Confirmation dialog for deletion
- Form auto-reset after successful submission

## Database Schema

### Book Model
```javascript
{
  bookName: String (required),
  authorName: String (required),
  isbnNumber: String (required, unique),
  publicationYear: Number (required, min: 1000),
  createdAt: Date (default: current date)
}
```

## Troubleshooting

### MongoDB Connection Issues
- Verify your MongoDB Atlas connection string in `backend/server.js`
- Ensure your IP address is whitelisted in MongoDB Atlas
- Check your internet connection

### Port Already in Use
- Backend: Change port in `server.js` if 5000 is in use
- Frontend: React will ask to use a different port if 3000 is in use

### CORS Issues
- CORS is enabled in the backend for all origins
- Ensure the backend is running before starting the frontend

### Axios Connection Issues
- Verify the API URL in `frontend/src/App.js` matches your backend URL
- Default is `http://localhost:5000`

## Future Enhancements

- Search and filter functionality
- Sort by book name, author, or publication year
- User authentication and authorization
- Book ratings and reviews
- Multiple library support
- Book availability tracking
- Image thumbnails for books

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please check the code comments or review the API documentation above.

---

**Happy Reading!** 📖
