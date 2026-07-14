import React, { useState, useEffect } from 'react';
import '../styles/Page.css';

function Voting({ user, token }) {
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/voting/candidates`);
      const data = await response.json();
      setCandidates(data);
    } catch (err) {
      setError('Failed to load candidates');
    }
  };

  const handleVote = async (e) => {
    e.preventDefault();
    
    if (!selectedCandidate) {
      setError('Please select a candidate');
      return;
    }

    if (!window.confirm('Are you sure you want to cast this vote? You cannot change it later.')) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/voting/vote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ candidateId: selectedCandidate }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Vote cast successfully!');
        setTimeout(() => window.location.href = '/results', 2000);
      } else {
        setError(data.message || 'Failed to cast vote');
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
        <h2>Cast Your Vote</h2>
        <p className="subtitle">Select a candidate to vote for</p>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="candidates-list">
          {candidates.map((candidate) => (
            <div
              key={candidate._id}
              className={`candidate-card ${selectedCandidate === candidate._id ? 'selected' : ''}`}
              onClick={() => setSelectedCandidate(candidate._id)}
            >
              <div className="candidate-info">
                <h3>{candidate.name}</h3>
                <p className="party">{candidate.party}</p>
                <p className="platform">{candidate.platform}</p>
              </div>
              <input
                type="radio"
                name="candidate"
                value={candidate._id}
                checked={selectedCandidate === candidate._id}
                onChange={(e) => setSelectedCandidate(e.target.value)}
              />
            </div>
          ))}
        </div>

        <button
          onClick={handleVote}
          className="btn-primary"
          disabled={loading || !selectedCandidate}
        >
          {loading ? 'Casting vote...' : 'Cast Vote'}
        </button>
      </div>
    </div>
  );
}

export default Voting;
