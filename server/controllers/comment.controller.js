// Importing the Comment model from the models directory
import Comment from '../models/comment.model.js';

// Function to create a new comment
export const createComment = async (req, res, next) => {
  try {
    // Extracting content, postId, and userId from the request body
    const { content, postId, userId } = req.body;

    // Checking if the user making the request is the owner of the comment
    if (userId !== req.user.id) {
      return next(
        errorHandler(403, 'You are not allowed to create this comment') // If not, return a 403 Forbidden error
      );
    }

    // Creating a new comment instance
    const newComment = new Comment({
      content,
      postId,
      userId,
    });

    // Saving the new comment to the database
    await newComment.save();

    // Sending back the newly created comment as a response
    res.status(200).json(newComment);
  } catch (error) {
    // Handling errors
    next(error);
  }
};

// Function to get all comments for a specific post
export const getPostComments = async (req, res, next) => {
  try {
    // Fetching comments based on postId and sorting them in descending order by creation time
    const comments = await Comment.find({ postId: req.params.postId }).sort({
      createdAt: -1, // -1 means descending order
    });

    // Sending the fetched comments as a response
    res.status(200).json(comments);
  } catch (error) {
    // Handling errors
    next(error);
  }
};

// Function to like or unlike a comment
export const likeComment = async (req, res, next) => {
  try {
    // Finding the comment by its ID
    const comment = await Comment.findById(req.params.commentId);

    // If the comment is not found, return an error
    if (!comment) {
      return next(errorHandler(404, 'Comment not found'));
    }

    // Checking if the user has already liked the comment
    const userIndex = comment.likes.indexOf(req.user.id);

    if (userIndex === -1) {
      // If the user hasn't liked the comment, increase the like count and add the user to the likes array
      comment.numberOfLikes += 1;
      comment.likes.push(req.user.id);
    } else {
      // If the user has already liked the comment, decrease the like count and remove the user from the likes array
      comment.numberOfLikes -= 1;
      comment.likes.splice(userIndex, 1);
    }

    // Saving the updated comment
    await comment.save();

    // Sending back the updated comment as a response
    res.status(200).json(comment);
  } catch (error) {
    // Handling errors
    next(error);
  }
};

// Function to edit a comment
export const editComment = async (req, res, next) => {
  try {
    // Finding the comment by its ID
    const comment = await Comment.findById(req.params.commentId);

    // If the comment is not found, return an error
    if (!comment) {
      return next(errorHandler(404, 'Comment not found'));
    }

    // Checking if the user is the owner of the comment or an admin
    if (comment.userId !== req.user.id && !req.user.isAdmin) {
      return next(
        errorHandler(403, 'You are not allowed to edit this comment')
      );
    }

    // Updating the comment's content
    const editedComment = await Comment.findByIdAndUpdate(
      req.params.commentId,
      { content: req.body.content },
      { new: true } // Ensures the response contains the updated comment
    );

    // Sending back the updated comment
    res.status(200).json(editedComment);
  } catch (error) {
    // Handling errors
    next(error);
  }
};

// Function to delete a comment
export const deleteComment = async (req, res, next) => {
  try {
    // Finding the comment by its ID
    const comment = await Comment.findById(req.params.commentId);

    // If the comment is not found, return an error
    if (!comment) {
      return next(errorHandler(404, 'Comment not found'));
    }

    // Checking if the user is the owner of the comment or an admin
    if (comment.userId !== req.user.id && !req.user.isAdmin) {
      return next(
        errorHandler(403, 'You are not allowed to delete this comment')
      );
    }

    // Deleting the comment from the database
    await Comment.findByIdAndDelete(req.params.commentId);

    // Sending a success message as a response
    res.status(200).json('Comment has been deleted');
  } catch (error) {
    // Handling errors
    next(error);
  }
};

// Function to get all comments (admin only)
export const getcomments = async (req, res, next) => {
  // Checking if the user is an admin
  if (!req.user.isAdmin)
    return next(errorHandler(403, 'You are not allowed to get all comments'));

  try {
    // Extracting pagination parameters from query (optional)
    const startIndex = parseInt(req.query.startIndex) || 0;
    const limit = parseInt(req.query.limit) || 9;
    const sortDirection = req.query.sort === 'desc' ? -1 : 1;

    // Fetching comments with sorting and pagination
    const comments = await Comment.find()
      .sort({ createdAt: sortDirection })
      .skip(startIndex)
      .limit(limit);

    // Counting the total number of comments
    const totalComments = await Comment.countDocuments();

    // Calculating the number of comments made in the last month
    const now = new Date();
    const oneMonthAgo = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      now.getDate()
    );
    const lastMonthComments = await Comment.countDocuments({
      createdAt: { $gte: oneMonthAgo }, // Only count comments created in the last month
    }); 

    // Sending the response with comments and statistics
    res.status(200).json({ comments, totalComments, lastMonthComments });
  } catch (error) {
    // Handling errors
    next(error);
  }
};
