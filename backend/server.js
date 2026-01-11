const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/recipe-keeper';

// Placeholder for logic if no real DB connection string is provided
if (MONGO_URI === 'PLACEHOLDER') {
    console.warn('Warning: No MONGO_URI provided. Using in-memory mock or failing gracefully.');
}

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/recipes', require('./routes/recipeRoutes'));

app.get('/', (req, res) => {
    res.send('Recipe Keeper API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
