const express = require('express');
let books = require("./booksdb.js");
const public_users = express.Router();

// Get the book list available in the shop
public_users.get('/', function(req, res) {
    // simulate async operation
    setTimeout(() => {
        res.json(books);
    }, 1000); // 1 second delay
});


// Get book details based on ISBN
public_users.get('/isbn/:isbn', (req, res) => {
    const getBookByISBN = (isbn) => {
        return new Promise((resolve, reject) => {
            if (books[isbn]) {
                resolve(books[isbn]);
            } else {
                reject("Book not found");
            }
        });
    };

    getBookByISBN(req.params.isbn)
        .then(book => res.json(book))
        .catch(err => res.status(404).json({ message: err }));
});


// Get book details based on author
public_users.get('/author/:author', (req, res) => {
    const getBooksByAuthor = (author) => {
        return new Promise((resolve, reject) => {
            const results = Object.values(books).filter(book => book.author.toLowerCase().includes(author.toLowerCase()));
            results.length > 0 ? resolve(results) : reject("No books found for this author");
        });
    };

    getBooksByAuthor(req.params.author)
        .then(results => res.json(results))
        .catch(err => res.status(404).json({ message: err }));
});

// Get book details based on title
public_users.get('/title/:title', (req, res) => {
    const getBooksByTitle = (title) => {
        return new Promise((resolve, reject) => {
            const results = Object.values(books).filter(book => book.title.toLowerCase().includes(title.toLowerCase()));
            results.length > 0 ? resolve(results) : reject("No books found with this title");
        });
    };

    getBooksByTitle(req.params.title)
        .then(results => res.json(results))
        .catch(err => res.status(404).json({ message: err }));
});


// Get book review
public_users.get('/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.json(books[isbn].reviews || {});
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

module.exports.general = public_users;
