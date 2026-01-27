import express from 'express'; // Import express for creating the router
import {
  deleteUser, // Import the deleteUser function from the user controller
  getUser, // Import the getUser function from the user controller
  getUsers, // Import the getUsers function from the user controller
  signout, // Import the signout function from the user controller
  test, // Import the test function from the user controller
  updateUser, // Import the updateUser function from the user controller
} from '../controllers/user.controller.js';
import { verifyToken } from '../utils/verifyUser.js'; // Import the verifyToken middleware for authentication

const router = express.Router(); // Create a new router instance

router.get('/test', test); // Define a GET route for testing the API, handled by the test function
router.put('/update/:userId', verifyToken, updateUser); // Define a PUT route for updating a user, handled by the updateUser function and protected by the verifyToken middleware
router.delete('/delete/:userId', verifyToken, deleteUser); // Define a DELETE route for deleting a user, handled by the deleteUser function and protected by the verifyToken middleware
router.post('/signout', signout); // Define a POST route for signing out a user, handled by the signout function
router.get('/getusers', verifyToken, getUsers); // Define a GET route for getting all users, handled by the getUsers function and protected by the verifyToken middleware
router.get('/:userId', getUser); // Define a GET route for getting a single user by ID, handled by the getUser function

export default router; // Export the router for use in other parts of the application


