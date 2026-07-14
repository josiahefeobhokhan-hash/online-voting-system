import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';

function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_API_URL}/verification/status`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setStatus(data);
    } catch (error) {
      console.error('Error fetching status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <h1>Online Voting System</h1>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h2>Welcome, {user?.firstName}!</h2>
          <p>Age: {user?.age} years | Email: {user?.email}</p>
        </div>

        {!loading && status && (
          <div className="status-cards">
            <div className={`status-card ${status.isVerified ? 'verified' : 'pending'}`}>
              <h3>Verification Status</h3>
              <p className="status-badge">
                {status.isVerified ? '✓ Verified' : '✗ Pending Verification'}
              </p>
              <button
                className="btn-action"
                onClick={() => navigate('/verification')}
                disabled={status.isVerified}
              >
                {status.isVerified ? 'Verified' : 'Verify Now'}
              </button>
            </div>

            <div className={`status-card ${status.hasVoted ? 'voted' : 'available'}`}>
              <h3>Voting Status</h3>
              <p className="status-badge">
                {status.hasVoted ? '✓ Voted' : '○ Ready to Vote'}
              </p>
              <button
                className="btn-action"
                onClick={() => navigate('/voting')}
                disabled={!status.isVerified || status.hasVoted}
              >
                {status.hasVoted ? 'Already Voted' : 'Vote Now'}
              </button>
            </div>

            <div className="status-card">
              <h3>View Results</h3>
              <p>Check the current voting results</p>
              <button
                className="btn-action"
                onClick={() => navigate('/results')}
              >
                View Results
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
