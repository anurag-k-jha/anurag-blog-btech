import jwt from 'jsonwebtoken'; // Import jsonwebtoken for verifying JWT tokens
import { errorHandler } from './error.js'; // Import the custom error handler

export const verifyToken = (req, res, next) => { // Define and export the verifyToken middleware function
  const token = req.cookies.access_token; // Get the access token from the cookies

  if (!token) { // Check if the token is not present
    return next(errorHandler(401, 'Unauthorized')); // If not, return a 401 Unauthorized error
  }

  jwt.verify(token, 'AnuragBlog', (err, user) => { // Verify the token using the secret key 'AnuragBlog'
    if (err) { // Check if there is an error during verification
      return next(errorHandler(401, 'Unauthorized')); // If there is, return a 401 Unauthorized error
    }
    req.user = user; // If the token is valid, set the user object in the request
    next(); // Call the next middleware function
  });
};
