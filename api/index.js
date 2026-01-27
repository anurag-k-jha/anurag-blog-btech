// Importing required modules
import express from 'express';  // Express framework for building the server
import mongoose from 'mongoose';  // Mongoose for MongoDB database connection and schema management
import dotenv from 'dotenv';  // dotenv is used to load environment variables from a .env file
import userRoutes from './routes/user.route.js';  // Importing user-related routes
import authRoutes from './routes/auth.route.js';  // Importing authentication-related routes
import postRoutes from './routes/post.route.js';  // Importing post-related routes
import commentRoutes from './routes/comment.route.js';  // Importing comment-related routes
import cookieParser from 'cookie-parser';  // Middleware to parse cookies in incoming requests
import path from 'path';  // Node.js built-in module for handling file and directory paths

// Load environment variables from .env file
dotenv.config();

// Connecting to MongoDB database using Mongoose
mongoose
  .connect('mongodb+srv://anurag:Abcd1234@blog.3kufuf8.mongodb.net/?retryWrites=true&w=majority&appName=Blog') 
  .then(() => {
    console.log('MongoDb is connected');  // Log success message if connection is successful
  })
  .catch((err) => {
    console.log(err);  // Log error if connection fails
  });

// Get the directory name of the current module
const __dirname = path.resolve();  // `path.resolve()` provides absolute path of the current directory

// Create an instance of Express application
const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

// Middleware to parse cookies from client requests
app.use(cookieParser());

// Start the Express server on port 3000
app.listen(3000, () => {
  console.log('Server is running on port 3000!');  // Log message when server starts
});

// Setting up API routes for different functionalities
app.use('/api/user', userRoutes);  // Route handling user-related requests (e.g., profile, settings)
app.use('/api/auth', authRoutes);  // Route handling authentication (e.g., login, signup)
app.use('/api/post', postRoutes);  // Route handling posts (e.g., create, read, update, delete posts)
app.use('/api/comment', commentRoutes);  // Route handling comments (e.g., add, delete, fetch comments)

// Serving the frontend (React/Vue/Angular) build files from the `client/dist` directory
app.use(express.static(path.join(__dirname, '/client/dist')));

// Handle all routes that are not explicitly defined (i.e., frontend routes)
// This serves the main `index.html` file for frontend single-page applications (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html'));
});

// Global error-handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;  // If the error has a statusCode, use it; otherwise, default to 500
  const message = err.message || 'Internal Server Error';  // Default error message
  res.status(statusCode).json({  // Sending JSON response with error details
    success: false,
    statusCode,
    message,
  });
});
