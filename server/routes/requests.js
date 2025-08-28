const express = require('express');
const Request = require('../models/Request');
const Book = require('../models/Book');
const auth  = require('../middleware/auth');

const router = express.Router();

// Create a request
router.post('/', auth, async (req, res) => {
  try {
    const { bookId, message } = req.body;

    const book = await Book.findById(bookId).populate('owner');
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.owner._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot request your own book' });
    }

    if (!book.available) {
      return res.status(400).json({ message: 'Book is not available' });
    }

    // Check if request already exists
    const existingRequest = await Request.findOne({
      book: bookId,
      requester: req.user._id,
      status: 'pending'
    });

    if (existingRequest) {
      return res.status(400).json({ message: 'You have already requested this book' });
    }

    const request = new Request({
      book: bookId,
      requester: req.user._id,
      owner: book.owner._id,
      message
    });

    await request.save();
    await request.populate(['book', 'requester', 'owner']);

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get received requests
router.get('/received', auth, async (req, res) => {
  try {
    const requests = await Request.find({ owner: req.user._id })
      .populate('book')
      .populate('requester', 'name email')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get sent requests
router.get('/sent', auth, async (req, res) => {
  try {
    const requests = await Request.find({ requester: req.user._id })
      .populate('book')
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update request status
router.patch('/:id', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const request = await Request.findOne({ _id: req.params.id, owner: req.user._id });

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    request.status = status;
    await request.save();

    // If accepted, mark book as unavailable
    if (status === 'accepted') {
      await Book.findByIdAndUpdate(request.book, { available: false });
    }

    await request.populate(['book', 'requester', 'owner']);
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
