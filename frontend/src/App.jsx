import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Common/Navbar';
import AuthModal from './components/Auth/AuthModal';
import Home from './pages/Home';
import DonorDashboard from './pages/DonorDashboard';
import OrgDashboard from './pages/OrgDashboard';
import { initSocket, disconnectSocket } from './services/socket';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [alertTrigger, setAlertTrigger] = useState(0);

  // Initialize Auth State from LocalStorage
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }

    // Initialize Global socket connection
    initSocket();

    return () => {
      // Disconnect socket when app unmounts
      disconnectSocket();
    };
  }, []);

  const handleAuthSuccess = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem('token', userToken);
    localStorage.setItem('user', JSON.stringify(userData));
    // Refresh WebSocket connection details
    initSocket();
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    disconnectSocket();
  };

  // Callback whenever the map or dashboard detects a real-time websocket broadcast
  const handleNewAlertObserved = () => {
    setAlertTrigger((prev) => prev + 1);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-inter">
        {/* Navigation Header */}
        <Navbar
          user={user}
          onLogout={handleLogout}
          onOpenLogin={() => setIsLoginOpen(true)}
        />

        {/* Page Content */}
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  alertTrigger={alertTrigger}
                  onNewAlertObserved={handleNewAlertObserved}
                />
              }
            />
            <Route
              path="/donor-dashboard"
              element={
                user && user.role === 'DONOR' ? (
                  <DonorDashboard user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route
              path="/org-dashboard"
              element={
                user && user.role === 'ORG' ? (
                  <OrgDashboard user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Auth Modal */}
        <AuthModal
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
          onAuthSuccess={handleAuthSuccess}
        />

        {/* Footer */}
        <footer className="bg-[#113f15] text-emerald-250 py-8 border-t border-emerald-950 text-center text-xs font-medium">
          <div className="max-w-7xl mx-auto px-4 space-y-2">
            <p>🌳 ReTreevolution Global Dashboard Platform &copy; 2026. All rights reserved.</p>
            <p className="opacity-60">Leveraging AI & Decentralized Systems to Protect the Biosphere.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
