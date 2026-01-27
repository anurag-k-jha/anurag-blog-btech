// Importing React and necessary hooks
import React, { useEffect, useState } from 'react';

// Importing Drag & Drop components from 'react-beautiful-dnd'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

// Importing axios for making API requests
import axios from 'axios';

const DashboardPosts = () => {
  // State to store the list of posts
  const [posts, setPosts] = useState([]);

  // Fetch posts from the API when the component mounts
  useEffect(() => {
    axios.get('/api/posts')  // Sending a GET request to fetch posts
      .then((response) => setPosts(response.data)); // Updating the state with fetched data
  }, []);

  // Function to handle the drag-and-drop event
  const handleOnDragEnd = (result) => {
    if (!result.destination) return; // If dropped outside, do nothing

    // Creating a new array from the existing posts
    const reorderedPosts = Array.from(posts);

    // Removing the dragged post from its original position
    const [movedPost] = reorderedPosts.splice(result.source.index, 1);

    // Inserting the dragged post at its new position
    reorderedPosts.splice(result.destination.index, 0, movedPost);

    // Updating the state with the reordered posts
    setPosts(reorderedPosts);

    // (Optional) You can make an API request here to update the order in the backend
  };

  return (
    // DragDropContext wraps the entire drag-and-drop functionality
    <DragDropContext onDragEnd={handleOnDragEnd}>
      {/* Droppable component represents the list that can have draggable items */}
      <Droppable droppableId="posts">
        {(provided) => (
          <ul {...provided.droppableProps} ref={provided.innerRef}>
            {/* Mapping through posts to create draggable list items */}
            {posts.map((post, index) => (
              <Draggable key={post._id} draggableId={post._id} index={index}>
                {(provided) => (
                  <li
                    ref={provided.innerRef} // Ref for DOM manipulation
                    {...provided.draggableProps} // Properties required for drag functionality
                    {...provided.dragHandleProps} // Properties required for dragging the element
                    className="p-4 mb-2 bg-gray-100 rounded" // Tailwind CSS for styling
                  >
                    {post.title} {/* Displaying the post title */}
                  </li>
                )}
              </Draggable>
            ))}
            {provided.placeholder} {/* Placeholder to maintain spacing during dragging */}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default DashboardPosts; // Exporting the component for use in other files
