import React, { useEffect, useState } from 'react';
import BookCard from '../components/BookCard';

export default function BooksPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('http://localhost:5000/api/v1/books');
        
        if (!response.ok) {
          throw new Error(`Failed to fetch books: Server returned status ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          setData(result.data);
        } else {
          throw new Error(result.error || 'Failed to fetch book data');
        }
      } catch (err) {
        setError(err.message || 'An error occurred while fetching books');
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Library Catalog</h2>
          <p className="page-subtitle">Browse through available literature and check statuses in real time.</p>
        </div>
      </div>

      {loading && (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Fetching book catalog from server...</p>
        </div>
      )}

      {error && (
        <div className="error-banner">
          <span style={{ fontSize: '1.5rem' }}>⚠️</span>
          <div>
            <strong>Error Loading Books:</strong>
            <p style={{ marginTop: '0.2rem', fontSize: '0.95rem' }}>{error}</p>
          </div>
        </div>
      )}

      {!loading && !error && data.length === 0 && (
        <div className="no-data">
          <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>No books found in the library database.</p>
          <p style={{ fontSize: '0.95rem' }}>Try adding books to seed the database or check back later.</p>
        </div>
      )}

      {!loading && !error && data.length > 0 && (
        <div className="books-grid">
          {data.map((book) => (
            <BookCard
              key={book._id || book.isbn}
              title={book.title}
              author={book.author}
              category={book.category}
              available={book.available}
              isbn={book.isbn}
            />
          ))}
        </div>
      )}
    </div>
  );
}
