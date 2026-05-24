const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./library.db');

db.serialize(() => {
  // 1. Users Table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    role TEXT,
    email TEXT
  )`);

  // 2. Categories Table
  db.run(`CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT
  )`);

  // 3. Books Table
  db.run(`CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    author TEXT,
    isbn TEXT,
    category_id INTEGER,
    quantity INTEGER,
    status TEXT,
    FOREIGN KEY(category_id) REFERENCES categories(id)
  )`);

  // 4. Borrow Records Table
  db.run(`CREATE TABLE IF NOT EXISTS borrow_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    book_id INTEGER,
    issue_date DATE,
    due_date DATE,
    return_date DATE,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(book_id) REFERENCES books(id)
  )`);

  // 5. Fine Payments Table
  db.run(`CREATE TABLE IF NOT EXISTS fine_payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    borrow_record_id INTEGER,
    amount REAL,
    payment_date DATE,
    FOREIGN KEY(borrow_record_id) REFERENCES borrow_records(id)
  )`);

  // 6. Activity Logs Table
  db.run(`CREATE TABLE IF NOT EXISTS activity_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    action TEXT,
    details TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});
db.run(`INSERT INTO books (title, author, isbn, category_id, quantity, status) 
        VALUES ('Harry Potter', 'J.K. Rowling', '12345', 1, 5, 'Available')`);

module.exports = db;