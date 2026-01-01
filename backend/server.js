const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(
  'mongodb+srv://admin:admin123456@cluster0.cva0upp.mongodb.net/?appName=Cluster0'
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
const bookRoutes = require('./routes/feedbackRoutes');
app.use('/api/books', bookRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: err.message });
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
