// Importing mongoose, which is used to interact with MongoDB
import mongoose from 'mongoose';

// Defining the schema for a blog post
const postSchema = new mongoose.Schema(
  {
    // Storing the ID of the user who created the post
    userId: {
      type: String, // Data type is String (it stores the user's ID as a string)
      required: true, // This field is mandatory
    },
    
    // The main content of the blog post
    content: {
      type: String, // Data type is String
      required: true, // This field is mandatory (post cannot be empty)
    },
    
    // The title of the blog post
    title: {
      type: String, // Data type is String
      required: true, // Title is mandatory
      unique: true, // Ensures that no two posts have the same title
    },
    
    // Optional image associated with the blog post
    image: {
      type: String, // Data type is String (stores the URL of the image)
      default: 'https://www.hostinger.com/tutorials/wp-content/uploads/sites/2/2021/09/how-to-write-a-blog-post.png', 
      // If no image is provided, this default image URL is used
    },
    
    // Category of the blog post (e.g., tech, food, travel)
    category: {
      type: String, // Data type is String
      default: 'uncategorized', // If no category is provided, it defaults to "uncategorized"
    },
    
    // A unique identifier for the blog post used in the URL (slug-based routing)
    slug: {
      type: String, // Data type is String
      required: true, // Slug is mandatory
      unique: true, // Ensures that each post has a unique slug
    },
  },
  { timestamps: true } // This automatically adds `createdAt` and `updatedAt` fields
);

// Creating the Post model based on the schema
const Post = mongoose.model('Post', postSchema);

// Exporting the Post model so it can be used in other parts of the application
export default Post;
