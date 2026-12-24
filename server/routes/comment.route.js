import express from 'express'; // Import express for creating the router
import { verifyToken } from '../utils/verifyUser.js'; // Import the verifyToken middleware for authentication
import {
  createComment,
  deleteComment,
  editComment,
  getPostComments,
  getcomments,
  likeComment,
} from '../controllers/comment.controller.js'; // Import the comment controller functions

const router = express.Router(); // Create a new router instance

router.post('/create', verifyToken, createComment); // Define a POST route for creating a comment, handled by the createComment function and protected by the verifyToken middleware
router.get('/getPostComments/:postId', getPostComments); // Define a GET route for getting comments for a specific post, handled by the getPostComments function
router.put('/likeComment/:commentId', verifyToken, likeComment); // Define a PUT route for liking a comment, handled by the likeComment function and protected by the verifyToken middleware
router.put('/editComment/:commentId', verifyToken, editComment); // Define a PUT route for editing a comment, handled by the editComment function and protected by the verifyToken middleware
router.delete('/deleteComment/:commentId', verifyToken, deleteComment); // Define a DELETE route for deleting a comment, handled by the deleteComment function and protected by the verifyToken middleware
router.get('/getcomments', verifyToken, getcomments); // Define a GET route for getting all comments, handled by the getcomments function and protected by the verifyToken middleware

export default router; // Export the router for use in other parts of the application
