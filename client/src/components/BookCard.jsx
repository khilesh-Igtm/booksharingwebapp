import { useState } from 'react';
import './BookCard.css';

const UPLOADS_BASE_URL = import.meta.env.VITE_UPLOADS_BASE_URL;

const BookCard = ({ book, onRequest, onDelete, onToggleAvailability, showRequestButton = false, showOwnerActions = false }) => {
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestMessage, setRequestMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      await onRequest(book._id, requestMessage);
      setShowRequestForm(false);
      setRequestMessage('');
    } catch (error) {
      // Error is handled in parent component
    } finally {
      setSubmitting(false);
    }
  };

  const getConditionClass = (condition) => {
    switch (condition) {
      case 'excellent': return 'condition-excellent';
      case 'good': return 'condition-good';
      case 'fair': return 'condition-fair';
      case 'poor': return 'condition-poor';
      default: return '';
    }
  };

  return (
    <div className="book-card">
      <div className="book-image">
        <img 
          src={`${UPLOADS_BASE_URL}/${book.image}`} 
          alt={book.title}
          onError={(e) => {
            e.target.src = 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300';
          }}
        />
      </div>
      
      <div className="book-content">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-owner">Owner: {book.owner?.name}</p>
        
        <div className="book-meta">
          <span className={`condition-badge ${getConditionClass(book.condition)}`}>
            {book.condition.charAt(0).toUpperCase() + book.condition.slice(1)}
          </span>
          <span className={`availability-badge ${book.available ? 'available' : 'unavailable'}`}>
            {book.available ? 'Available' : 'Unavailable'}
          </span>
        </div>

        {showRequestButton && book.available && (
          <div className="book-actions">
            {!showRequestForm ? (
              <button 
                className="request-btn"
                onClick={() => setShowRequestForm(true)}
              >
                Request Book
              </button>
            ) : (
              <form onSubmit={handleRequestSubmit} className="request-form">
                <textarea
                  placeholder="Add a message (optional)"
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  rows="3"
                />
                <div className="request-form-actions">
                  <button type="submit" disabled={submitting}>
                    {submitting ? 'Sending...' : 'Send Request'}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setShowRequestForm(false)}
                    className="cancel-btn"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {showOwnerActions && (
          <div className="owner-actions">
            <button
              className={`toggle-btn ${book.available ? 'make-unavailable' : 'make-available'}`}
              onClick={() => onToggleAvailability(book._id, !book.available)}
            >
              Mark as {book.available ? 'Unavailable' : 'Available'}
            </button>
            <button
              className="delete-btn"
              onClick={() => onDelete(book._id)}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;