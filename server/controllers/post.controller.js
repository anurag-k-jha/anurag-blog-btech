// Import the Post model, which represents blog posts in the database.
import Post from '../models/post.model.js';

// Import the error handler utility to manage errors.
import { errorHandler } from '../utils/error.js';

/**
 * Create a new blog post.
 * This function ensures only admins can create posts.
 */
export const create = async (req, res, next) => {
  // Check if the user is an admin. If not, return a 403 (Forbidden) error.
  if (!req.user.isAdmin) {
    return next(errorHandler(403, 'You are not allowed to create a post'));
  }

  // Validate that both title and content are provided.
  if (!req.body.title || !req.body.content) {
    return next(errorHandler(400, 'Please provide all required fields'));
  }

  // Generate a unique slug from the post title.
  const slug = req.body.title
    .split(' ') // Split title into words
    .join('-') // Join words with hyphens
    .toLowerCase() // Convert to lowercase
    .replace(/[^a-zA-Z0-9-]/g, ''); // Remove special characters

  // Create a new Post instance with the provided data.
  const newPost = new Post({
    ...req.body, // Spread the request body fields (title, content, etc.)
    slug, // Add generated slug
    userId: req.user.id, // Assign the current user as the post owner
  });

  try {
    // Save the new post to the database
    const savedPost = await newPost.save();
    // Respond with the created post
    res.status(201).json(savedPost);
  } catch (error) {
    next(error); // Pass the error to the error handler
  }
};

/**
 * Get posts based on various query parameters.
 */
export const getposts = async (req, res, next) => {
  try {
    // Extract query parameters for pagination and sorting
    const startIndex = parseInt(req.query.startIndex) || 0; // Default to 0 if not provided
    const limit = parseInt(req.query.limit) || 9; // Default to 9 posts per request
    const sortDirection = req.query.order === 'asc' ? 1 : -1; // Determine sorting order

    // Build the search query dynamically based on user filters
    const posts = await Post.find({
      ...(req.query.userId && { userId: req.query.userId }), // Filter by user ID
      ...(req.query.category && { category: req.query.category }), // Filter by category
      ...(req.query.slug && { slug: req.query.slug }), // Filter by slug
      ...(req.query.postId && { _id: req.query.postId }), // Filter by post ID
      ...(req.query.searchTerm && {
        $or: [
          { title: { $regex: req.query.searchTerm, $options: 'i' } }, // Case-insensitive title search
          { content: { $regex: req.query.searchTerm, $options: 'i' } }, // Case-insensitive content search
        ],
      }),
    })
      .sort({ updatedAt: sortDirection }) // Sort by last updated time
      .skip(startIndex) // Skip results for pagination
      .limit(limit); // Limit the number of results

    // Count the total number of posts in the database
    const totalPosts = await Post.countDocuments();

    // Calculate the date one month ago
    const now = new Date();
    const oneMonthAgo = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      now.getDate()
    );

    // Count the number of posts created in the last month
    const lastMonthPosts = await Post.countDocuments({
      createdAt: { $gte: oneMonthAgo },
    });

    // Return posts along with total and last month's post count
    res.status(200).json({
      posts,
      totalPosts,
      lastMonthPosts,
    });
  } catch (error) {
    next(error); // Pass the error to the error handler
  }
};

/**
 * Delete a post.
 * Ensures only admins or the post owner can delete a post.
 */
export const deletepost = async (req, res, next) => {
  // Check if the user is an admin OR the owner of the post.
  if (!req.user.isAdmin || req.user.id !== req.params.userId) {
    return next(errorHandler(403, 'You are not allowed to delete this post'));
  }

  try {
    // Find and delete the post by ID
    await Post.findByIdAndDelete(req.params.postId);
    // Respond with success message
    res.status(200).json('The post has been deleted');
  } catch (error) {
    next(error); // Pass the error to the error handler
  }
};

/**
 * Update a post.
 * Ensures only admins or the post owner can update a post.
 */
export const updatepost = async (req, res, next) => {
  // Check if the user is an admin OR the owner of the post.
  if (!req.user.isAdmin || req.user.id !== req.params.userId) {
    return next(errorHandler(403, 'You are not allowed to update this post'));
  }

  try {
    // Find the post by ID and update it with new data
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.postId,
      {
        $set: {
          title: req.body.title, // Update title
          content: req.body.content, // Update content
          category: req.body.category, // Update category
          image: req.body.image, // Update image
        },
      },
      { new: true } // Return the updated post
    );

    // Respond with the updated post
    res.status(200).json(updatedPost);
  } catch (error) {
    next(error); // Pass the error to the error handler
  }
};
