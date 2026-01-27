// Importing the Express framework to create routes
import express from 'express';

// Importing the verifyToken function to authenticate users before allowing certain actions
import { verifyToken } from '../utils/verifyUser.js';

// Importing functions from the post controller that handle creating, deleting, retrieving, and updating posts
import { create, deletepost, getposts, updatepost } from '../controllers/post.controller.js';

// Creating an instance of an Express router to define routes separately
const router = express.Router();

/* 
   Route for creating a new post.
   - Uses the POST method.
   - Requires user authentication (`verifyToken` middleware).
   - Calls the `create` function from the post controller to handle post creation.
*/
router.post('/create', verifyToken, create);

/* 
   Route for retrieving all posts.
   - Uses the GET method.
   - Calls the `getposts` function from the post controller to fetch posts.
   - This route is public, meaning no authentication is required.
*/
router.get('/getposts', getposts);

/* 
   Route for deleting a specific post.
   - Uses the DELETE method.
   - Requires authentication (`verifyToken` middleware).
   - Takes `postId` and `userId` as route parameters.
   - Calls the `deletepost` function from the post controller to handle deletion.
*/
router.delete('/deletepost/:postId/:userId', verifyToken, deletepost);

/* 
   Route for updating a specific post.
   - Uses the PUT method.
   - Requires authentication (`verifyToken` middleware).
   - Takes `postId` and `userId` as route parameters.
   - Calls the `updatepost` function from the post controller to handle the update.
*/
router.put('/updatepost/:postId/:userId', verifyToken, updatepost);

// Exporting the router so it can be used in the main API file
export default router;
