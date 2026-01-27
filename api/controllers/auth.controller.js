import User from '../models/user.model.js'; // Import the User model
import bcryptjs from 'bcryptjs'; // Import bcryptjs for password hashing
import { errorHandler } from '../utils/error.js'; // Import custom error handler
import jwt from 'jsonwebtoken'; // Import jsonwebtoken for creating JWT tokens

// Signup function to handle user registration
export const signup = async (req, res, next) => {
  const { username, email, password } = req.body; // Extract username, email, and password from request body

  // Check if any of the fields are missing or empty
  if (
    !username ||
    !email ||     
    !password ||
    username === '' ||
    email === '' ||
    password === ''
  ) {
    next(errorHandler(400, 'All fields are required')); // If any field is missing, pass an error to the error handler
  }

  const hashedPassword = bcryptjs.hashSync(password, 10); // Hash the password using bcryptjs

  // Create a new User object with the provided data
  const newUser = new User({
    username,
    email,
    password: hashedPassword,
  });

  try {
    await newUser.save(); // Save the new user to the database
    res.json('Signup successful'); // Send a success response
  } catch (error) {
    next(error); // Pass any errors to the error handler
  }
};

// Signin function to handle user login
export const signin = async (req, res, next) => {
  const { email, password } = req.body; // Extract email and password from request body

  // Check if any of the fields are missing or empty
  if (!email || !password || email === '' || password === '') {
    next(errorHandler(400, 'All fields are required')); // If any field is missing, pass an error to the error handler
  }

  try {
    const validUser = await User.findOne({ email }); // Find the user by email in the database
    if (!validUser) {
      return next(errorHandler(404, 'User not found')); // If user is not found, return a 404 error
    }
    const validPassword = bcryptjs.compareSync(password, validUser.password); // Compare the provided password with the stored hashed password
    if (!validPassword) {
      return next(errorHandler(400, 'Invalid password')); // If password is invalid, return a 400 error
    }
    const token = jwt.sign(
      { id: validUser._id, isAdmin: validUser.isAdmin }, // Create a JWT token with the user's ID and admin status
      'AnuragBlog'
    );

    const { password: pass, ...rest } = validUser._doc; // Exclude the password from the user data

    res
      .status(200)
      .cookie('access_token', token, {
        httpOnly: true, // Send the token as an HTTP-only cookie
      })
      .json(rest); // Send the user data (excluding the password) as a JSON response
  } catch (error) {
    next(error); // Pass any errors to the error handler
  }
};

// Google function to handle user login/signup via Google
export const google = async (req, res, next) => {
  const { email, name, googlePhotoUrl } = req.body; // Extract email, name, and googlePhotoUrl from request body
  try {
    const user = await User.findOne({ email }); // Find the user by email in the database
    if (user) {
      const token = jwt.sign(
        { id: user._id, isAdmin: user.isAdmin }, // Create a JWT token with the user's ID and admin status
        'AnuragBlog'
       );
      const { password, ...rest } = user._doc; // Exclude the password from the user data
      res
        .status(200)
        .cookie('access_token', token, {
          httpOnly: true, // Send the token as an HTTP-only cookie
        })
        .json(rest); // Send the user data (excluding the password) as a JSON response
    } else {
      const generatedPassword =
        Math.random().toString(36).slice(-8) +
        Math.random().toString(36).slice(-8); // Generate a random password
      const hashedPassword = bcryptjs.hashSync(generatedPassword, 10); // Hash the generated password
      const newUser = new User({
        username:
          name.toLowerCase().split(' ').join('') +
          Math.random().toString(9).slice(-4), // Create a unique username
        email,
        password: hashedPassword,
        profilePicture: googlePhotoUrl, // Set the profile picture from Google
      });
      await newUser.save(); // Save the new user to the database
      const token = jwt.sign(
        { id: newUser._id, isAdmin: newUser.isAdmin }, // Create a JWT token with the new user's ID and admin status
        'AnuragBlog'
      );
      const { password, ...rest } = newUser._doc; // Exclude the password from the new user data
      res
        .status(200)
        .cookie('access_token', token, {
          httpOnly: true, // Send the token as an HTTP-only cookie
        })
        .json(rest); // Send the new user data (excluding the password) as a JSON response
    }
  } catch (error) {
    next(error); // Pass any errors to the error handler
  }
};
