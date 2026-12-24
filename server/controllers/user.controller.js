import bcryptjs from 'bcryptjs'; // Import bcryptjs for password hashing
import { errorHandler } from '../utils/error.js'; // Import custom error handler
import User from '../models/user.model.js'; // Import the User model

// Test function to check if the API is working
export const test = (req, res) => {
  res.json({ message: 'API is working!' }); // Send a JSON response with a message
};

// Function to update a user
export const updateUser = async (req, res, next) => {
  if (req.user.id !== req.params.userId) { // Check if the authenticated user is the owner of the user being updated
    return next(errorHandler(403, 'You are not allowed to update this user')); // If not, return a 403 error
  }
  if (req.body.password) { // Check if the password is being updated
    if (req.body.password.length < 6) { // Check if the password is at least 6 characters long
      return next(errorHandler(400, 'Password must be at least 6 characters')); // If not, return a 400 error
    }
    req.body.password = bcryptjs.hashSync(req.body.password, 10); // Hash the new password using bcryptjs
  }
  if (req.body.username) { // Check if the username is being updated
    if (req.body.username.length < 7 || req.body.username.length > 20) { // Check if the username is between 7 and 20 characters
      return next(
        errorHandler(400, 'Username must be between 7 and 20 characters') // If not, return a 400 error
      );
    }
    if (req.body.username.includes(' ')) { // Check if the username contains spaces
      return next(errorHandler(400, 'Username cannot contain spaces')); // If it does, return a 400 error
    }
    if (req.body.username !== req.body.username.toLowerCase()) { // Check if the username is lowercase
      return next(errorHandler(400, 'Username must be lowercase')); // If not, return a 400 error
    }
    if (!req.body.username.match(/^[a-zA-Z0-9]+$/)) { // Check if the username contains only letters and numbers
      return next(
        errorHandler(400, 'Username can only contain letters and numbers') // If not, return a 400 error
      );
    }
  }
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.userId,
      {
        $set: {
          username: req.body.username, // Update the username
          email: req.body.email, // Update the email
          profilePicture: req.body.profilePicture, // Update the profile picture
          password: req.body.password, // Update the password
        },
      },
      { new: true } // Return the updated document
    );
    const { password, ...rest } = updatedUser._doc; // Exclude the password from the user data
    res.status(200).json(rest); // Send the updated user data as a JSON response
  } catch (error) {
    next(error); // Pass any errors to the error handler
  }
};

// Function to delete a user
export const deleteUser = async (req, res, next) => {
  if (!req.user.isAdmin && req.user.id !== req.params.userId) { // Check if the authenticated user is an admin or the owner of the user being deleted
    return next(errorHandler(403, 'You are not allowed to delete this user')); // If not, return a 403 error
  }
  try {
    await User.findByIdAndDelete(req.params.userId); // Delete the user from the database
    res.status(200).json('User has been deleted'); // Send a success message as a JSON response
  } catch (error) {
    next(error); // Pass any errors to the error handler
  }
};

// Function to sign out a user
export const signout = (req, res, next) => {
  try {
    res
      // .clearCookie('access_token') // Clear the access token cookie
      .clearCookie('access_token', {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production' || process.env.VERCEL === '1',
  sameSite: 'lax',
  path: '/',
})
      .status(200) // Set the status code to 200
      .json('User has been signed out'); // Send a success message as a JSON response
  } catch (error) {
    next(error); // Pass any errors to the error handler
  }
};

// Function to get all users with pagination and sorting
export const getUsers = async (req, res, next) => {
  if (!req.user.isAdmin) { // Check if the authenticated user is an admin
    return next(errorHandler(403, 'You are not allowed to see all users')); // If not, return a 403 error
  }
  try {
    const startIndex = parseInt(req.query.startIndex) || 0; // Get the start index for pagination from the query string
    const limit = parseInt(req.query.limit) || 9; // Get the limit for pagination from the query string
    const sortDirection = req.query.sort === 'asc' ? 1 : -1; // Get the sort direction from the query string

    const users = await User.find()
      .sort({ createdAt: sortDirection }) // Sort users by creation date
      .skip(startIndex) // Skip users for pagination
      .limit(limit); // Limit the number of users for pagination

    const usersWithoutPassword = users.map((user) => {
      const { password, ...rest } = user._doc; // Exclude the password from the user data
      return rest; // Return the user data without the password
    });

    const totalUsers = await User.countDocuments(); // Count the total number of users

    const now = new Date(); // Get the current date
    const oneMonthAgo = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      now.getDate()
    ); // Get the date one month ago
    const lastMonthUsers = await User.countDocuments({
      createdAt: { $gte: oneMonthAgo }, // Count the number of users created in the last month
    });

    res.status(200).json({
      users: usersWithoutPassword, // Send the users without passwords
      totalUsers, // Send the total number of users
      lastMonthUsers, // Send the number of users created in the last month
    });
  } catch (error) {
    next(error); // Pass any errors to the error handler
  }
};

// Function to get a single user by ID
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.userId); // Find the user by ID
    if (!user) {
      return next(errorHandler(404, 'User not found')); // If user is not found, return a 404 error
    }
    const { password, ...rest } = user._doc; // Exclude the password from the user data
    res.status(200).json(rest); // Send the user data as a JSON response
  } catch (error) {
    next(error); // Pass any errors to the error handler
  }
};