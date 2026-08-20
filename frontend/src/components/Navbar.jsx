import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar-container">
      <div className="navbar-content">
        <NavLink to="/" className="navbar-brand">
          📚 CHARUSAT LibSpace
        </NavLink>
        <div className="navbar-links">
          <NavLink 
            to="/" 
            end
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Home
          </NavLink>
          <NavLink 
            to="/books" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Books List
          </NavLink>
          <NavLink 
            to="/borrow" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Borrow Book
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
