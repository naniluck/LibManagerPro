const express = require('express');
const cors = require('cors');
const db = require('./database');
const app = express();

app.use(cors());
app.use(express.json());

// Get all books
app.get('/api/books', (req, res) => {
    db.all("SELECT * FROM books", [], (err, rows) => {
        if (err) res.status(400).json({"error": err.message});
        else res.json({ "data": rows });
    });
});

// Create a book record
app.post('/api/books', (req, res) => {
    const { title, author, isbn, category_id, quantity, status } = req.body;
    db.run(`INSERT INTO books (title, author, isbn, category_id, quantity, status) VALUES (?,?,?,?,?,?)`,
        [title, author, isbn, category_id, quantity, status],
        function(err) {
            if (err) res.status(400).json({"error": err.message});
            else res.json({ "id": this.lastID });
        });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});