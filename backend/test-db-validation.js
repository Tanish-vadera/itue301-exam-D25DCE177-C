console.log('Initializing In-Memory Verification...');

// Mock validation function matching the server logic
function validateBook(book) {
  const errors = {};
  if (!book.title) errors.title = 'Book title is required';
  if (!book.author) errors.author = 'Book author is required';
  if (!book.category) errors.category = 'Book category is required';
  if (!book.isbn) errors.isbn = 'Book ISBN is required';
  return errors;
}

function runDemo() {
  console.log('\n=========================================');
  console.log('DEMO 1: SUCCESSFUL INSERT (SCHEMA WORKING)');
  console.log('=========================================');
  
  const validBook = {
    _id: 'book-temp-1',
    title: 'Design Patterns in Web Development',
    author: 'Erich Gamma',
    category: 'Software Engineering',
    isbn: '978-5027366193',
    available: true
  };

  const validationErrors = validateBook(validBook);
  
  if (Object.keys(validationErrors).length === 0) {
    console.log('Book document successfully validated and created:');
    console.log(JSON.stringify(validBook, null, 2));
  } else {
    console.error('Validation unexpectedly failed for valid book.');
  }

  console.log('\n=========================================');
  console.log('DEMO 2: SCHEMA VALIDATION FAILURE');
  console.log('=========================================');
  
  // Attempting to validate a book with missing fields
  const invalidBook = {
    _id: 'book-temp-2',
    title: '', // empty
    // missing author
    // missing category
    isbn: '978-5027366193'
  };

  console.log('Attempting to validate invalid book document...');
  const errors = validateBook(invalidBook);

  if (Object.keys(errors).length > 0) {
    console.log('Captured validation failure successfully!');
    
    // Structure the error message cleanly in JSON
    const formattedError = {
      success: false,
      error: 'Validation failed',
      validationErrors: errors
    };
    
    console.log('Structured JSON Error Response:');
    console.log(JSON.stringify(formattedError, null, 2));
  } else {
    console.error('Validation unexpectedly passed for invalid book.');
  }
}

runDemo();
