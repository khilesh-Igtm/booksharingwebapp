const express = require('express');
const multer = require('multer');
const path = require('path');
const Book = require('../models/Book');
const auth  = require('../middleware/auth');

const router = express.Router();

// Multer configuration for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads/'));
  },
  filename: function (req, file, cb) {
    cb(
      null,
      Date.now() +
        '-' +
        Math.round(Math.random() * 1e9) +
        path.extname(file.originalname)
    );
  }
});

const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images are allowed!'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  }
});

// Get all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find({ available: true })
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's books
router.get('/my-books', auth, async (req, res) => {
  try {
    const books = await Book.find({ owner: req.user._id }).sort({
      createdAt: -1
    });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a book
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { title, author, condition } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const book = new Book({
      title,
      author,
      condition,
      image: req.file.filename,
      owner: req.user._id
    });

    await book.save();
    await book.populate('owner', 'name email');

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update book availability
router.patch('/:id/availability', auth, async (req, res) => {
  try {
    const { available } = req.body;
    const book = await Book.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    book.available = available;
    await book.save();

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a book
router.delete('/:id', auth, async (req, res) => {
  try {
    const book = await Book.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
