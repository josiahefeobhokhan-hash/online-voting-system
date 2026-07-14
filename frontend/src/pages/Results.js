import React, { useState, useEffect } from 'react';
import '../styles/Page.css';

function Results({ token }) {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResults();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchResults, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchResults = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/voting/results`);
      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError('Failed to load results');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="page-container">Loading results...</div>;
  if (error) return <div className="page-container error-message">{error}</div>;

  return (
    <div className="page-container">
      <div className="page-box">
        <h2>Voting Results</h2>
        <p className="subtitle">Live voting results</p>

        <div className="results-info">
          <p>Total Votes Cast: <strong>{results?.totalVotes || 0}</strong></p>
        </div>

        <div className="results-list">
          {results?.candidates.map((candidate, index) => (
            <div key={index} className="result-item">
              <div className="result-header">
                <h4>{candidate.name}</h4>
                <span className="party-badge">{candidate.party}</span>
              </div>
              <div className="result-stats">
                <p>Votes: <strong>{candidate.voteCount}</strong></p>
                <p>Percentage: <strong>{candidate.percentage}%</strong></p>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${candidate.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <button className="btn-secondary" onClick={() => window.location.href = '/dashboard'}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Results;
