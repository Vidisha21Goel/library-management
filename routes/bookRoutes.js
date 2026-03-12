const express = require('express');
const router = express.Router();
const {
  addBook,
  getAllBooks,
  searchBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');

// IMPORTANT: /search route must come BEFORE /:id route
router.get('/search', searchBooks);

router.post('/', addBook);
router.get('/', getAllBooks);
router.get('/:id', getBookById);
router.put('/:id', updateBook);
router.delete('/:id', deleteBook);

module.exports = router;
