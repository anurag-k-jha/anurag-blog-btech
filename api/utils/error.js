export const errorHandler = (statusCode, message) => { // Define and export the errorHandler function, which takes a statusCode and a message as parameters
  const error = new Error(); // Create a new Error object
  error.statusCode = statusCode; // Set the statusCode property of the error object to the provided statusCode
  error.message = message; // Set the message property of the error object to the provided message
  return error; // Return the error object
};
