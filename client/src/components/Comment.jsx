// Importing necessary libraries and components
import moment from 'moment'; // For formatting dates
import { useEffect, useState } from 'react'; // React hooks for state and side effects
import { FaThumbsUp } from 'react-icons/fa'; // FontAwesome thumbs-up icon
import { useSelector } from 'react-redux'; // For accessing Redux state
import { Button, Textarea } from 'flowbite-react'; // UI components from Flowbite
import { set } from 'mongoose'; // (Unused import, can be removed)

export default function Comment({ comment, onLike, onEdit, onDelete }) {
  // State to store user data
  const [user, setUser] = useState({});
  // State to track if the comment is being edited
  const [isEditing, setIsEditing] = useState(false);
  // State to store the edited content of the comment
  const [editedContent, setEditedContent] = useState(comment.content);
  // Accessing the current user from Redux state
  const { currentUser } = useSelector((state) => state.user);

  // Fetch user data when the component mounts or when the comment changes
  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await fetch(`/api/user/${comment.userId}`); // Fetch user data by userId
        const data = await res.json();
        if (res.ok) {
          setUser(data); // Set the fetched user data
        }
      } catch (error) {
        console.log(error.message); // Log any errors
      }
    };
    getUser();
  }, [comment]);

  // Function to enable editing mode
  const handleEdit = () => {
    setIsEditing(true);
    setEditedContent(comment.content); // Set the current comment content in the editor
  };

  // Function to save the edited comment
  const handleSave = async () => {
    try {
      const res = await fetch(`/api/comment/editComment/${comment._id}`, {
        method: 'PUT', // HTTP PUT request to update the comment
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: editedContent, // Send the updated content
        }),
      });
      if (res.ok) {
        setIsEditing(false); // Exit editing mode
        onEdit(comment, editedContent); // Call the onEdit callback with updated content
      }
    } catch (error) {
      console.log(error.message); // Log any errors
    }
  };

  return (
    <div className='flex p-4 border-b dark:border-gray-600 text-sm'>
      {/* User profile picture */}
      <div className='flex-shrink-0 mr-3'>
        <img
          className='w-10 h-10 rounded-full bg-gray-200'
          src={user.profilePicture} // User's profile picture
          alt={user.username} // User's username as alt text
        />
      </div>
      <div className='flex-1'>
        {/* Display username and comment creation time */}
        <div className='flex items-center mb-1'>
          <span className='font-bold mr-1 text-xs truncate'>
            {user ? `@${user.username}` : 'anonymous user'} {/* Fallback for anonymous users */}
          </span>
          <span className='text-gray-500 text-xs'>
            {moment(comment.createdAt).fromNow()} {/* Display relative time */}
          </span>
        </div>
        {isEditing ? (
          <>
            {/* Textarea for editing the comment */}
            <Textarea
              className='mb-2'
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)} // Update edited content
            />
            {/* Buttons to save or cancel editing */}
            <div className='flex justify-end gap-2 text-xs'>
              <Button
                type='button'
                size='sm'
                gradientDuoTone='purpleToBlue'
                onClick={handleSave} // Save the edited comment
              >
                Save
              </Button>
              <Button
                type='button'
                size='sm'
                gradientDuoTone='purpleToBlue'
                outline
                onClick={() => setIsEditing(false)} // Cancel editing
              >
                Cancel
              </Button>
            </div>
          </>
        ) : (
          <>
            {/* Display the comment content */}
            <p className='text-gray-500 pb-2'>{comment.content}</p>
            {/* Actions: Like, Edit, Delete */}
            <div className='flex items-center pt-2 text-xs border-t dark:border-gray-700 max-w-fit gap-2'>
              {/* Like button */}
              <button
                type='button'
                onClick={() => onLike(comment._id)} // Trigger onLike callback
                className={`text-gray-400 hover:text-blue-500 ${
                  currentUser &&
                  comment.likes.includes(currentUser._id) &&
                  '!text-blue-500' // Highlight if liked by the current user
                }`}
              >
                <FaThumbsUp className='text-sm' />
              </button>
              {/* Display number of likes */}
              <p className='text-gray-400'>
                {comment.numberOfLikes > 0 &&
                  comment.numberOfLikes +
                    ' ' +
                    (comment.numberOfLikes === 1 ? 'like' : 'likes')}
              </p>
              {/* Edit and Delete buttons for authorized users */}
              {currentUser &&
                (currentUser._id === comment.userId || currentUser.isAdmin) && (
                  <>
                    <button
                      type='button'
                      onClick={handleEdit} // Enable editing mode
                      className='text-gray-400 hover:text-blue-500'
                    >
                      Edit
                    </button>
                    <button
                      type='button'
                      onClick={() => onDelete(comment._id)} // Trigger onDelete callback
                      className='text-gray-400 hover:text-red-500'
                    >
                      Delete
                    </button>
                  </>
                )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}