import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Placeholder Pages
const InboxPage = () => (
  <div className="page">
    <h2>📬 Inbox</h2>
    <p>Main dashboard - message list from wireframe Screen 1</p>
    {/* TODO: Show messages, AI suggestion box, reply panel */}
  </div>
);

const PatientsPage = () => (
  <div className="page">
    <h2>👥 Patients</h2>
    <p>Searchable patient directory from wireframe Screen 3</p>
    {/* TODO: Patient table, search, filters */}
  </div>
);

const AnalyticsPage = () => (
  <div className="page">
    <h2>📊 Analytics</h2>
    <p>Activity dashboard with stats from wireframe Screen 4</p>
    {/* TODO: Show tiles: messages received, AI replies sent, appointments captured, avg response time */}
  </div>
);

const SettingsPage = () => (
  <div className="page">
    <h2>⚙️ Settings</h2>
    <p>Clinic configuration from wireframe Screen 5</p>
    {/* TODO: Clinic info form, WhatsApp config, team management, AI toggles */}
  </div>
);

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    // TODO: Call /api/auth/login
    console.log('Login:', { email, password });
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Inbox AI</h1>
        <p>WhatsApp Shared Inbox for Clinics</p>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Clinic Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  return (
    <Router>
      <div className="app">
        <header className="header">
          <div className="header-left">
            <h1>Inbox AI</h1>
            <p>Dr. Sharma's Clinic</p>
          </div>
          <div className="header-right">
            <button onClick={() => setIsLoggedIn(false)}>Logout</button>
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
