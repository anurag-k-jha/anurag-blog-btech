// Importing the Button component from the Flowbite React UI library
import { Button } from 'flowbite-react';

// Exporting the CallToAction component as the default export
export default function CallToAction() {
  return (
    // Outer div: a flex container with padding, border, and rounded corners
    <div className='flex flex-col sm:flex-row p-3 border border-teal-500 
                    justify-center items-center rounded-tl-3xl rounded-br-3xl 
                    text-center'>

      {/* Inner div: A flex container that centers content vertically and horizontally */}
      <div className="flex-1 justify-center flex flex-col">
        
        {/* Heading */}
        <h2 className='text-2xl'>
          Want to learn more about MERN Stack?
        </h2>

        {/* Paragraph text with gray color and margin */}
        <p className='text-gray-500 my-2'>
          Check out these blogs on TechThreads for exciting JavaScript projects and more.
        </p>

        {/* Button from Flowbite with gradient styling */}
        <Button gradientDuoTone='purpleToPink' className='rounded-tl-xl rounded-bl-none'>
          {/* Anchor tag inside button to navigate to a blog (replace `#` with actual link) */}
          <a href="#" target='_blank' rel='noopener noreferrer'>
            Explore TechThreads
          </a>
        </Button>

      </div>
    </div>
  );
}
