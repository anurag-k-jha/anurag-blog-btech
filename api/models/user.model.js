import mongoose from 'mongoose'; // Import mongoose for MongoDB interaction

// Define the schema for the User model
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String, // The username of the user
      required: true, // This field is required
      unique: true, // The username must be unique
    },
    email: {
      type: String, // The email of the user
      required: true, // This field is required
      unique: true, // The email must be unique
    },
    password: {
      type: String, // The password of the user
      required: true, // This field is required
    },
    profilePicture: {
      type: String, // The URL of the user's profile picture
      default: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png', // Default profile picture URL if none is provided
    },
    isAdmin: {
      type: Boolean, // Indicates if the user is an admin
      default: false, // Default value is false
    },
  },
  { timestamps: true } // Automatically add createdAt and updatedAt fields
);

// Create the User model using the schema
const User = mongoose.model('User', userSchema);

// Export the User model for use in other parts of the application
export default User;