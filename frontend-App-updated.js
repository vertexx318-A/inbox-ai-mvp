// frontend/src/App.js (UPDATED - with login integration)
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { authAPI } from './services/api';
import LoginPage from './pages/LoginPage';
import './App.css';

// Placeholder Pages
const InboxPage = () => (
  <div className="page">
    <h2>📬 Inbox</h2>
    <p>Main dashboard - message list from wireframe Screen 1</p>
  </div>
);

const PatientsPage = () => (
  <div className="page">
    <h2>👥 Patients</h2>
    <p>Searchable patient directory from wireframe Screen 3</p>
  </div>
);

const AnalyticsPage = () => (
  <div className="page">
    <h2>📊 Analytics</h2>
    <p>Activity dashboard with stats from wireframe Screen 4</p>
  </div>
);

const SettingsPage = () => (
  <div className="page">
    <h2>⚙️ Settings</h2>
    <p>Clinic configuration from wireframe Screen 5</p>
  </div>
);

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Failed to parse user from storage:', err);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (teamMember) => {
    setUser(teamMember);
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      console.error('Logout error:', err);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;
  }

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <Router>
      <div className="app">
        <header className="header">
          <div className="header-left">
            <h1>Inbox AI</h1>
            <p>{user.clinic?.name}</p>
          </div>
          <div className="header-right">
            <span className="user-name">{user.name}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </header>

        <div className="container">
          <aside className="sidebar">
            <nav>
              <Link to="/" className="nav-link">
                💬 Messages
              </Link>
              <Link to="/patients" className="nav-link">
                👥 Patients
              </Link>
              <Link to="/analytics" className="nav-link">
                📊 Analytics
              </Link>
              <Link to="/settings" className="nav-link">
                ⚙️ Settings
              </Link>
            </nav>
          </aside>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<InboxPage />} />
              <Route path="/patients" element={<PatientsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
