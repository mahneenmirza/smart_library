# Smart Library System - Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd feedback
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:
```
MONGODB_URI=mongodb+srv://admin:admin123456@cluster0.cva0upp.mongodb.net/?appName=Cluster0
PORT=5000
```

Start the backend:
```bash
npm start
# or
node server.js
```

You should see: `Server running on port 5000` and `MongoDB Connected`

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Create a `.env` file in the frontend folder:
```
REACT_APP_API_URL=http://localhost:5000
```

Start the frontend:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Testing Data Saving

1. Open the application in your browser
2. Add a book with all details
3. Check backend terminal for any errors
4. Check MongoDB Atlas to verify the document was saved
5. Refresh the page - the book should still be there

## Project Structure
```
├── backend/
│   ├── models/          (Database schemas)
│   ├── routes/          (API endpoints)
│   ├── server.js        (Main server file)
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js       (Main React component)
│   │   ├── App.css      (Styling)
│   │   └── index.js
│   └── package.json
├── README.md            (Project documentation)
└── SETUP.md             (This file)
```

## Troubleshooting

**MongoDB Connection Error:**
- Check your internet connection
- Verify MongoDB credentials in `.env`
- Check MongoDB Atlas IP whitelist

**CORS Error:**
- Backend is running on port 5000
- Frontend is running on port 3000
- Both services must be running simultaneously

**Port Already in Use:**
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

## API Endpoints

- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
