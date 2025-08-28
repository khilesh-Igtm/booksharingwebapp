import { useAuth } from '../context/AuthContext';
import './Header.css';

const Header = ({ currentPage, setCurrentPage }) => {
  const { isAuthenticated, user, logout } = useAuth();
  

  const handleLogout = () => {
    logout();
    setCurrentPage('books');
  };

  if (!isAuthenticated) {
    return (
      <header className="header">
        <div className="header-container">
          <h1 className="logo">BookExchange</h1>
          <nav className="nav">
            <button 
              className={currentPage === 'books' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setCurrentPage('books')}
            >
              Browse Books
            </button>
            <button 
              className={currentPage === 'login' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setCurrentPage('login')}
            >
              Login
            </button>
            <button 
              className={currentPage === 'register' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setCurrentPage('register')}
            >
              Sign Up
            </button>
          </nav>
        </div>
      </header>
    );
  }

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">BookExchange</h1>
        <nav className="nav">
          <button 
            className={currentPage === 'books' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setCurrentPage('books')}
          >
            Browse Books
          </button>
          <button 
            className={currentPage === 'add-book' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setCurrentPage('add-book')}
          >
            Add Book
          </button>
          <button 
            className={currentPage === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setCurrentPage('dashboard')}
          >
            Dashboard
          </button>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;