import mongoose from 'mongoose'; // Import mongoose for MongoDB interaction

// Define the schema for the Comment model
const commentSchema = new mongoose.Schema(
  {
    content: {
      type: String, // The content of the comment
      required: true, // This field is required
    },
    postId: {
      type: String, // The ID of the post the comment belongs to
      required: true, // This field is required
    },
    userId: {
      type: String, // The ID of the user who created the comment
      required: true, // This field is required
    },
    likes: {
      type: Array, // An array to store the IDs of users who liked the comment
      default: [], // Default value is an empty array
    },
    numberOfLikes: {
      type: Number, // The number of likes the comment has received
      default: 0, // Default value is 0
    },
  },
  { timestamps: true } // Automatically add createdAt and updatedAt fields
);

// Create the Comment model using the schema
const Comment = mongoose.model('Comment', commentSchema);

// Export the Comment model for use in other parts of the application
export default Comment;
