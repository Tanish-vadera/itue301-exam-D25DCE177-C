import React, { useEffect, useState } from 'react';

export default function BorrowPage() {
  // Lists for dropdown selections
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  
  // Form State
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [selectedBookId, setSelectedBookId] = useState('');
  const [borrowDate, setBorrowDate] = useState(new Date().toISOString().split('T')[0]);
  const [returnDate, setReturnDate] = useState(() => {
    const defaultReturn = new Date();
    defaultReturn.setDate(defaultReturn.getDate() + 14); // Default 14 days borrowing period
    return defaultReturn.toISOString().split('T')[0];
  });
  const [status, setStatus] = useState('borrowed');

  // Request UI State
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // Fetch books and members for dropdowns
  const fetchData = async () => {
    try {
      setLoading(true);
      setErrorMsg(null);
      
      const [booksRes, membersRes] = await Promise.all([
        fetch('http://localhost:5000/api/v1/books'),
        fetch('http://localhost:5000/api/v1/members')
      ]);

      const booksData = await booksRes.json();
      const membersData = await membersRes.json();

      if (booksData.success && membersData.success) {
        setBooks(booksData.data);
        setMembers(membersData.data);
      } else {
        throw new Error('Failed to retrieve initialization data from server.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Error connecting to the backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Helper to find name from selected IDs for Live Preview
  const getSelectedMemberName = () => {
    const member = members.find(m => m._id === selectedMemberId);
    return member ? member.name : 'Not selected';
  };

  const getSelectedMemberDept = () => {
    const member = members.find(m => m._id === selectedMemberId);
    return member ? member.department : '';
  };

  const getSelectedBookTitle = () => {
    const book = books.find(b => b._id === selectedBookId);
    return book ? book.title : 'Not selected';
  };

  const getSelectedBookAuthor = () => {
    const book = books.find(b => b._id === selectedBookId);
    return book ? book.author : '';
  };

  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMemberId || !selectedBookId) {
      setErrorMsg('Please select both a member and a book.');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg(null);
      setSuccessMsg(null);

      const response = await fetch('http://localhost:5000/api/v1/borrowings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          memberId: selectedMemberId,
          bookId: selectedBookId,
          borrowDate,
          returnDate,
          status
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSuccessMsg(`Success! "${result.data.bookId.title}" successfully issued to ${result.data.memberId.name}.`);
        // Reset form selections
        setSelectedBookId('');
        setSelectedMemberId('');
        // Refresh books list to reflect updated availability
        fetchData();
      } else {
        throw new Error(result.error || 'Failed to submit borrowing record.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'An error occurred during submission.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Issue Book</h2>
          <p className="page-subtitle">Log new book borrowings and check constraints instantly.</p>
        </div>
      </div>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Initializing forms and assets...</p>
        </div>
      ) : (
        <div className="form-layout">
          {/* Borrowing Form */}
          <div className="form-card">
            {successMsg && (
              <div className="success-banner">
                <span>✓ {successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="error-banner" style={{ padding: '0.8rem 1.2rem', marginBottom: '1.5rem' }}>
                <span>⚠️ {errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Member Selection */}
              <div className="form-group">
                <label className="form-label" htmlFor="member-select">Select Member</label>
                <select
                  id="member-select"
                  className="form-input"
                  value={selectedMemberId}
                  onChange={(e) => setSelectedMemberId(e.target.value)}
                  required
                >
                  <option value="">-- Choose Member --</option>
                  {members.map(member => (
                    <option key={member._id} value={member._id}>
                      {member.name} ({member.department})
                    </option>
                  ))}
                </select>
              </div>

              {/* Book Selection */}
              <div className="form-group">
                <label className="form-label" htmlFor="book-select">Select Book</label>
                <select
                  id="book-select"
                  className="form-input"
                  value={selectedBookId}
                  onChange={(e) => setSelectedBookId(e.target.value)}
                  required
                >
                  <option value="">-- Choose Book --</option>
                  {books.map(book => (
                    <option key={book._id} value={book._id} disabled={!book.available}>
                      {book.title} {book.available ? '' : '(Currently Borrowed)'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Fields */}
              <div className="form-group">
                <label className="form-label" htmlFor="borrow-date">Borrow Date</label>
                <input
                  id="borrow-date"
                  type="date"
                  className="form-input"
                  value={borrowDate}
                  onChange={(e) => setBorrowDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="return-date">Return Date</label>
                <input
                  id="return-date"
                  type="date"
                  className="form-input"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                />
              </div>

              {/* Status Selector */}
              <div className="form-group">
                <label className="form-label" htmlFor="status-select">Borrowing Status</label>
                <select
                  id="status-select"
                  className="form-input"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="borrowed">Borrowed</option>
                  <option value="returned">Returned</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>

              <button
                type="submit"
                className="form-submit-btn"
                disabled={submitting}
              >
                {submitting ? 'Processing Record...' : 'Confirm Issue'}
              </button>
            </form>
          </div>

          {/* Task 2: Live Preview displaying selected values as state changes */}
          <div className="preview-card">
            <h3 className="preview-title">
              <span>🎟️</span> Live Borrowing Ticket Preview
            </h3>
            <div style={{ marginTop: '1rem' }}>
              <div className="preview-field">
                <span className="preview-label">Member Name</span>
                <span className="preview-value" id="preview-member-name">
                  {getSelectedMemberName()}
                </span>
              </div>
              {getSelectedMemberDept() && (
                <div className="preview-field">
                  <span className="preview-label">Department</span>
                  <span className="preview-value" id="preview-member-dept" style={{ color: 'var(--primary)' }}>
                    {getSelectedMemberDept()}
                  </span>
                </div>
              )}
              <div className="preview-field">
                <span className="preview-label">Book Selected</span>
                <span className="preview-value" id="preview-book-title" style={{ maxWidth: '65%', textAlign: 'right' }}>
                  {getSelectedBookTitle()}
                </span>
              </div>
              {getSelectedBookAuthor() && (
                <div className="preview-field">
                  <span className="preview-label">Book Author</span>
                  <span className="preview-value" id="preview-book-author">
                    {getSelectedBookAuthor()}
                  </span>
                </div>
              )}
              <div className="preview-field">
                <span className="preview-label">Borrow Date</span>
                <span className="preview-value" id="preview-borrow-date">{borrowDate}</span>
              </div>
              <div className="preview-field">
                <span className="preview-label">Return Date</span>
                <span className="preview-value" id="preview-return-date">{returnDate}</span>
              </div>
              <div className="preview-field">
                <span className="preview-label">Status</span>
                <span className={`badge ${status === 'returned' ? 'badge-available' : 'badge-unavailable'}`} id="preview-status" style={{ margin: 0 }}>
                  {status}
                </span>
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '1.5rem', textAlign: 'center' }}>
              * Values update in real time based on active React form state.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
