// In-Memory Borrowing Schema Definition
module.exports = {
  memberId: 'Reference to Member (required)',
  bookId: 'Reference to Book (required)',
  borrowDate: 'Date (required)',
  returnDate: 'Date (required)',
  status: 'Enum: borrowed, returned, overdue (default borrowed)'
};
