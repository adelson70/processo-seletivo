const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Middleware
app.use(cors({
    methods: ['GET'],
    origin: 'http://localhost:5175'
}));
app.use(express.json({ limit: '0.1kb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', userRoutes);

// Error handling middleware
app.use(errorHandler);

module.exports = app;
