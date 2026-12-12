const mongoose = require('mongoose');

const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}:27017/travlr`;

// Monitor database connection events
mongoose.connection.on('connected', () => {
    console.log('Mongoose connected to travlr');
});

mongoose.connection.on('error', (err) => {
    console.error('Mongoose connection error:', err.message);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

// Connect to MongoDB
mongoose.connect(dbURI, {
    serverSelectionTimeoutMS: 5000
}).catch((err) => {
    console.error('Initial MongoDB connection failed:', err.message);
});

// Load the trip model
require('./travlr');
require('./users');

module.exports = mongoose;
