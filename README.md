# Library Book Management System

Advanced Web Development Frameworks Practical Examination
- **Roll Number:** D25DCE177
- **Batch:** C
- **Course Code:** ITUE301

A full-stack web application designed for a college library to manage catalogs of books, user memberships, and borrowing transactions. Built using the React, Express, and MongoDB (Mongoose) tech stack.

---

## Repository Structure

```
itue301-exam-D25DCE177-C/
├── frontend/             # React application (Vite-powered)
│   ├── src/
│   │   ├── components/   # Reusable components (Navbar, BookCard)
│   │   ├── pages/        # Views (HomePage, BooksPage, BorrowPage)
│   │   └── index.css     # Global glassmorphic styling
│   └── package.json
├── backend/              # Express backend server
│   ├── models/           # Mongoose schemas (Book, Member, Borrowing)
│   ├── server.js         # Entry point & REST API endpoints
│   ├── test-db-validation.js # Schema validation demonstration script
│   └── package.json
├── .env.example          # Sample environment variables
├── .gitignore            # Git exclusion definitions
└── README.md             # Setup and running instructions (this file)
```

---

## Pre-requisites
- **Node.js** (v18.x or above recommended)
- **npm** (v9.x or above)
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas URI.

---

## Setup & Installation

### 1. Database Configuration
Create a `.env` file at the **root level** of the repository:
```bash
# Copy from env.example
cp .env.example .env
```
Inside `.env`, configure the connection details:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/library-mgmt
```

### Easy Start (Run Both Concurrently)
To run both backend and frontend together using a single terminal from the repository root:
1. Run `npm install` at the root.
2. Run `npm run dev`.
This starts the Express server (port 5000) and the Vite frontend (port 5173) simultaneously!

---

### Alternative Setup (Separate Terminals)

### 2. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   *Alternatively, start the server using `npm start` or `node server.js`.*

*Note: On initial startup, the database is automatically seeded with default books and members.*

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Access the web interface in your browser at:
   `http://localhost:5173/`

---

## Features & REST API Documentation

### Backend Endpoints
- **GET** `/api/v1/books` - Retrieve list of all library books.
- **GET** `/api/v1/members` - Retrieve list of members.
- **GET** `/api/v1/borrowings` - Retrieve all borrowing logs (populates book and member data).
- **POST** `/api/v1/borrowings` - Issue a book borrowing record. Updates book availability to `false`.
- **GET** `/api/v1/test-validation` - Explicitly triggers and showcases Mongoose validation failures formatted as structured JSON.

### Middlewares
- **Custom Request Logger**: Logs `[METHOD] [PATH] [TIMESTAMP]` on every incoming API request.
- **Global Error Handler**: Captures all server and database validation failures, returning structured JSON error details and proper status codes (e.g. `400` for ValidationError, `500` for server errors).

---

## Task Verification & Mongoose Demonstration
You can run the Mongoose schema demonstration script locally to test database integration and see mock validation errors:
```bash
# Run from the repository root
node backend/test-db-validation.js
```
This script will:
1. Connect to MongoDB.
2. Insert a valid book using Mongoose to prove schema operation.
3. Attempt to save an invalid book to trigger schema validation errors.
4. Catch the error and print a structured JSON error representation.
5. Cleanup and close the connection.
