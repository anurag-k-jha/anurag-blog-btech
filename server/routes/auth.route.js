import express from 'express'; // Import express for creating the router
import { google, signin, signup } from '../controllers/auth.controller.js'; // Import the authentication controller functions

const router = express.Router(); // Create a new router instance

router.post('/signup', signup); // Define a POST route for user signup, handled by the signup function
router.post('/signin', signin); // Define a POST route for user signin, handled by the signin function
router.post('/google', google); // Define a POST route for Google authentication, handled by the google function

export default router; // Export the router for use in other parts of the applications