import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    totalBorrowings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const booksRes = await fetch('http://localhost:5000/api/v1/books');
        const booksData = await booksRes.json();
        
        const borrowingsRes = await fetch('http://localhost:5000/api/v1/borrowings');
        const borrowingsData = await borrowingsRes.json();

        if (booksData.success && borrowingsData.success) {
          const total = booksData.data.length;
          const available = booksData.data.filter(b => b.available).length;
          const borrowingsCount = borrowingsData.data.length;

          setStats({
            totalBooks: total,
            availableBooks: available,
            totalBorrowings: borrowingsCount
          });
        }
      } catch (err) {
        console.error('Error fetching statistics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Welcome to LibSpace</h2>
          <p className="page-subtitle">CHARUSAT Faculty of Technology & Engineering — CSPIT-IT</p>
        </div>
      </div>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Loading dashboard statistics...</p>
        </div>
      ) : (
        <>
          <div className="dashboard-grid">
            <div className="stat-card">
              <div className="stat-icon">📚</div>
              <div>
                <div className="stat-value">{stats.totalBooks}</div>
                <div className="stat-label">Total Books Cataloged</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🟢</div>
              <div>
                <div className="stat-value">{stats.availableBooks}</div>
                <div className="stat-label">Books Available</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">📖</div>
              <div>
                <div className="stat-value">{stats.totalBorrowings}</div>
                <div className="stat-label">Total Borrowing Logs</div>
              </div>
            </div>
          </div>

          <div className="quick-actions">
            <h3>Quick Operations</h3>
            <div className="actions-grid">
              <Link to="/books" className="action-btn-link">
                <div className="action-card">
                  <span className="icon">🔍</span>
                  <strong>Browse Catalog</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Search books & check live availability status.
                  </span>
                </div>
              </Link>
              <Link to="/borrow" className="action-btn-link">
                <div className="action-card">
                  <span className="icon">📝</span>
                  <strong>Borrow a Book</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Issue a library book to a student department-wise.
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
