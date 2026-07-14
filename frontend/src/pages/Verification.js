import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Page.css';

function Verification({ user, token }) {
  const navigate = useNavigate();
  const [nationalId, setNationalId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/verification/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId: user.id, nationalId }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Verification successful! You can now vote.');
        setTimeout(() => navigate('/voting'), 2000);
      } else {
        setError(data.message || 'Verification failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-box">
        <h2>Voter Verification</h2>
        <p className="subtitle">Verify your identity to proceed with voting</p>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="verification-info">
          <p>Welcome, {user?.firstName} {user?.lastName}</p>
          <p>Age: {user?.age} years</p>
          <p>Email: {user?.email}</p>
        </div>

        <form onSubmit={handleVerify}>
          <div className="form-group">
            <label>Enter your National ID for verification</label>
            <input
              type="text"
              value={nationalId}
              onChange={(e) => setNationalId(e.target.value)}
              placeholder="Your National ID"
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify Identity'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Verification;
