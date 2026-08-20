require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Task 3: Custom requestLogger middleware
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.path} [${timestamp}]`);
  next();
};
app.use(requestLogger);

// In-Memory Database Arrays
let books = [
  {
    _id: 'book-1',
    title: 'React Design Patterns',
    author: 'Alex Banks',
    category: 'Web Development',
    isbn: '978-0134456478',
    available: true
  },
  {
    _id: 'book-2',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Software Engineering',
    isbn: '978-0132350884',
    available: false
  },
  {
    _id: 'book-3',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    category: 'Computer Science',
    isbn: '978-0262033848',
    available: true
  },
  {
    _id: 'book-4',
    title: 'JavaScript: The Good Parts',
    author: 'Douglas Crockford',
    category: 'Web Development',
    isbn: '978-0596517748',
    available: true
  }
];

let members = [
  {
    _id: 'member-1',
    name: 'Tanish Patel',
    email: 'tanish.patel@charusat.edu.in',
    phone: '+919876543210',
    department: 'IT'
  },
  {
    _id: 'member-2',
    name: 'Arjun Sharma',
    email: 'arjun.sharma@charusat.edu.in',
    phone: '+919876543211',
    department: 'CSE'
  },
  {
    _id: 'member-3',
    name: 'Nisha Varma',
    email: 'nisha.varma@charusat.edu.in',
    phone: '+919876543212',
    department: 'CE'
  }
];

let borrowings = [
  {
    _id: 'borrow-1',
    memberId: 'member-1',
    bookId: 'book-2',
    borrowDate: '2026-08-15',
    returnDate: '2026-08-29',
    status: 'borrowed',
    createdAt: new Date().toISOString()
  }
];

// --- REST API Endpoints ---

// Task 3: GET /api/v1/books
app.get('/api/v1/books', (req, res) => {
  res.status(200).json({ success: true, count: books.length, data: books });
});

// GET /api/v1/members
app.get('/api/v1/members', (req, res) => {
  res.status(200).json({ success: true, count: members.length, data: members });
});

// POST /api/v1/members
app.post('/api/v1/members', (req, res, next) => {
  try {
    const { name, email, department, phone } = req.body;
    
    // Validation
    const validationErrors = {};
    if (!name) validationErrors.name = 'Member name is required';
    if (!email) validationErrors.email = 'Member email is required';
    if (!department) validationErrors.department = 'Member department is required';
    
    if (Object.keys(validationErrors).length > 0) {
      const err = new Error('Validation failed');
      err.name = 'ValidationError';
      err.errors = validationErrors;
      throw err;
    }

    // Check duplicate email
    if (members.some(m => m.email === email)) {
      const err = new Error('Duplicate email entered');
      err.code = 11000;
      err.keyPattern = { email: 1 };
      throw err;
    }

    const newMember = {
      _id: `member-${members.length + 1}`,
      name,
      email,
      phone: phone || '',
      department
    };
    members.push(newMember);
    res.status(201).json({ success: true, data: newMember });
  } catch (error) {
    next(error);
  }
});

// Task 3: GET /api/v1/borrowings
app.get('/api/v1/borrowings', (req, res) => {
  // Map/populate in-memory data
  const populatedBorrowings = borrowings.map(b => {
    const book = books.find(bk => bk._id === b.bookId) || { title: 'Unknown', author: 'Unknown', isbn: 'N/A' };
    const member = members.find(m => m._id === b.memberId) || { name: 'Unknown', email: 'N/A', department: 'N/A' };
    return {
      ...b,
      bookId: { _id: b.bookId, title: book.title, author: book.author, isbn: book.isbn },
      memberId: { _id: b.memberId, name: member.name, email: member.email, department: member.department }
    };
  });
  res.status(200).json({ success: true, count: populatedBorrowings.length, data: populatedBorrowings });
});

// Task 3: POST /api/v1/borrowings
app.post('/api/v1/borrowings', (req, res, next) => {
  try {
    const { memberId, bookId, borrowDate, returnDate, status } = req.body;

    // Validation
    const validationErrors = {};
    if (!memberId) validationErrors.memberId = 'Member reference is required';
    if (!bookId) validationErrors.bookId = 'Book reference is required';
    if (!borrowDate) validationErrors.borrowDate = 'Borrow date is required';
    if (!returnDate) validationErrors.returnDate = 'Return date is required';
    
    if (status && !['borrowed', 'returned', 'overdue'].includes(status)) {
      validationErrors.status = 'Status must be borrowed, returned, or overdue';
    }

    if (Object.keys(validationErrors).length > 0) {
      const err = new Error('Validation failed');
      err.name = 'ValidationError';
      err.errors = validationErrors;
      throw err;
    }

    // Check if the book exists and is available
    const bookIndex = books.findIndex(b => b._id === bookId);
    if (bookIndex === -1) {
      return res.status(404).json({ success: false, error: 'Book not found' });
    }
    
    const book = books[bookIndex];
    if (!book.available && status !== 'returned') {
      return res.status(400).json({ success: false, error: 'This book is already borrowed and not available' });
    }

    // Create the borrowing record
    const newBorrowing = {
      _id: `borrow-${borrowings.length + 1}`,
      memberId,
      bookId,
      borrowDate,
      returnDate,
      status: status || 'borrowed',
      createdAt: new Date().toISOString()
    };
    borrowings.push(newBorrowing);

    // Update book availability
    if (status !== 'returned') {
      books[bookIndex].available = false;
    } else {
      books[bookIndex].available = true;
    }

    const member = members.find(m => m._id === memberId) || { name: 'Unknown' };

    res.status(201).json({
      success: true,
      data: {
        ...newBorrowing,
        bookId: { _id: book._id, title: book.title },
        memberId: { _id: member._id, name: member.name }
      }
    });
  } catch (error) {
    next(error);
  }
});

// Task 5 (In-Memory Validation failure showcase): GET /api/v1/test-validation
app.get('/api/v1/test-validation', (req, res, next) => {
  try {
    // Explicitly triggers manual validation error by throwing a mock validation failure
    const err = new Error('Validation failed');
    err.name = 'ValidationError';
    err.errors = {
      memberId: 'Member reference is required',
      bookId: 'Book reference is required',
      borrowDate: 'Borrow date is required',
      returnDate: 'Return date is required',
      status: 'Status must be borrowed, returned, or overdue'
    };
    throw err;
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/books
app.post('/api/v1/books', (req, res, next) => {
  try {
    const { title, author, category, isbn } = req.body;
    
    // Validation
    const validationErrors = {};
    if (!title) validationErrors.title = 'Book title is required';
    if (!author) validationErrors.author = 'Book author is required';
    if (!category) validationErrors.category = 'Book category is required';
    if (!isbn) validationErrors.isbn = 'Book ISBN is required';

    if (Object.keys(validationErrors).length > 0) {
      const err = new Error('Validation failed');
      err.name = 'ValidationError';
      err.errors = validationErrors;
      throw err;
    }

    // Check duplicate isbn
    if (books.some(b => b.isbn === isbn)) {
      const err = new Error('Duplicate ISBN entered');
      err.code = 11000;
      err.keyPattern = { isbn: 1 };
      throw err;
    }

    const newBook = {
      _id: `book-${books.length + 1}`,
      title,
      author,
      category,
      isbn,
      available: true
    };
    books.push(newBook);
    res.status(201).json({ success: true, data: newBook });
  } catch (error) {
    next(error);
  }
});

// Task 3: Global error-handling middleware
app.use((err, req, res, next) => {
  console.error('Error handler caught error:', err.message);

  let status = 500;
  let errorMessage = 'An unhandled server error occurred';
  let validationErrors = null;

  if (err.code === 11000) {
    status = 400;
    errorMessage = 'Duplicate field value entered';
    validationErrors = {};
    const field = Object.keys(err.keyPattern)[0];
    validationErrors[field] = `The ${field} already exists and must be unique.`;
  }
  else if (err.name === 'ValidationError') {
    status = 400;
    errorMessage = 'Validation failed';
    validationErrors = err.errors;
  }
  else if (err.status) {
    status = err.status;
    errorMessage = err.message;
  } else {
    errorMessage = err.message;
  }

  res.status(status).json({
    success: false,
    error: errorMessage,
    validationErrors: validationErrors || undefined
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
