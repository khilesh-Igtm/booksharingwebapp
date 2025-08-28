import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ApiService from '../services/api';
import BookCard from './BookCard';
import './BookList.css';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await ApiService.getAllBooks();
      setBooks(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async (bookId, message) => {
    if (!isAuthenticated) {
      alert('Please login to request books');
      return;
    }

    try {
      await ApiService.createRequest({
        bookId,
        message
      });
      alert('Request sent successfully!');
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">Loading books...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="book-list-container">
      <div className="book-list-header">
        <h2>Available Books</h2>
        <p>Browse and request books from other users</p>
      </div>
      
      {books.length === 0 ? (
        <div className="empty-state">
          <h3>No books available</h3>
          <p>Be the first to add a book to the exchange!</p>
        </div>
      ) : (
        <div className="book-grid">
          {books.map(book => (
            <BookCard 
              key={book._id} 
              book={book} 
              onRequest={handleRequest}
              showRequestButton={isAuthenticated}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;