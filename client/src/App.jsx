import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import BookList from './components/BookList';
import Login from './components/Login';
import Register from './components/Register';
import AddBook from './components/AddBook';
import Dashboard from './components/Dashboard';
import './App.css';

const AppContent = () => {
  const [currentPage, setCurrentPage] = useState('books');
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'books':
        return <BookList />;
      case 'login':
        return <Login setCurrentPage={setCurrentPage} />;
      case 'register':
        return <Register setCurrentPage={setCurrentPage} />;
      case 'add-book':
        return <AddBook setCurrentPage={setCurrentPage} />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <BookList />;
    }
  };

  return (
    <div className="app">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;