import { useState, useEffect } from 'react';
import ApiService from '../services/api';
import BookCard from './BookCard';
import RequestCard from './RequestCard';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('my-books');
  const [myBooks, setMyBooks] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [booksData, receivedData, sentData] = await Promise.all([
        ApiService.getMyBooks(),
        ApiService.getReceivedRequests(),
        ApiService.getSentRequests()
      ]);

      setMyBooks(booksData);
      setReceivedRequests(receivedData);
      setSentRequests(sentData);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await ApiService.deleteBook(bookId);
        setMyBooks(myBooks.filter(book => book._id !== bookId));
      } catch (error) {
        alert(error.message);
      }
    }
  };

  const handleToggleAvailability = async (bookId, available) => {
    try {
      const updatedBook = await ApiService.updateBookAvailability(bookId, available);
      setMyBooks(myBooks.map(book => 
        book._id === bookId ? { ...book, available: updatedBook.available } : book
      ));
    } catch (error) {
      alert(error.message);
    }
  };

  const handleRequestStatusUpdate = async (requestId, status) => {
    try {
      const updatedRequest = await ApiService.updateRequestStatus(requestId, status);
      setReceivedRequests(receivedRequests.map(request =>
        request._id === requestId ? updatedRequest : request
      ));
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">Loading dashboard...</div>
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
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>My Dashboard</h2>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'my-books' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-books')}
        >
          My Books ({myBooks.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'received-requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('received-requests')}
        >
          Received Requests ({receivedRequests.filter(req => req.status === 'pending').length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'sent-requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('sent-requests')}
        >
          Sent Requests ({sentRequests.length})
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'my-books' && (
          <div className="my-books-section">
            {myBooks.length === 0 ? (
              <div className="empty-state">
                <h3>No books added yet</h3>
                <p>Add your first book to start exchanging!</p>
              </div>
            ) : (
              <div className="book-grid">
                {myBooks.map(book => (
                  <BookCard
                    key={book._id}
                    book={book}
                    showOwnerActions={true}
                    onDelete={handleDeleteBook}
                    onToggleAvailability={handleToggleAvailability}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'received-requests' && (
          <div className="requests-section">
            {receivedRequests.length === 0 ? (
              <div className="empty-state">
                <h3>No requests received</h3>
                <p>When someone requests your books, they'll appear here</p>
              </div>
            ) : (
              <div className="requests-grid">
                {receivedRequests.map(request => (
                  <RequestCard
                    key={request._id}
                    request={request}
                    type="received"
                    onStatusUpdate={handleRequestStatusUpdate}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'sent-requests' && (
          <div className="requests-section">
            {sentRequests.length === 0 ? (
              <div className="empty-state">
                <h3>No requests sent</h3>
                <p>Start browsing books and send your first request!</p>
              </div>
            ) : (
              <div className="requests-grid">
                {sentRequests.map(request => (
                  <RequestCard
                    key={request._id}
                    request={request}
                    type="sent"
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;