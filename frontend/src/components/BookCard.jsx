import React from 'react';

export default function BookCard({ title, author, category, available, isbn }) {
  return (
    <div className="book-card">
      <div className="book-header">
        <span className="book-category">{category}</span>
        <span className={`badge ${available ? 'badge-available' : 'badge-unavailable'}`}>
          {available ? 'Available' : 'Not Available'}
        </span>
      </div>
      <div>
        <h3 className="book-title" title={title}>{title}</h3>
        <p className="book-author">by {author}</p>
      </div>
      <div className="book-footer">
        <span className="isbn-tag">ISBN: {isbn || 'N/A'}</span>
      </div>
    </div>
  );
}
