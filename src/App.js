import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('http://localhost:3001/api/info');

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to the Home Page</h1>

        <div className="content-card">
          {loading && <p className="loading">Loading...</p>}

          {error && (
            <div className="error">
              <p>Error: {error}</p>
              <button onClick={fetchData} className="retry-button">
                Retry
              </button>
            </div>
          )}

          {data && !loading && (
            <div className="data-display">
              <h2>Backend Information:</h2>
              <div className="info-item">
                <strong>Message:</strong> {data.message}
              </div>
              <div className="info-item">
                <strong>Server Name:</strong> {data.data.serverName}
              </div>
              <div className="info-item">
                <strong>Version:</strong> {data.data.version}
              </div>
              <div className="info-item">
                <strong>Status:</strong> {data.data.status}
              </div>
              <div className="info-item">
                <strong>Timestamp:</strong> {new Date(data.timestamp).toLocaleString()}
              </div>
              <button onClick={fetchData} className="refresh-button">
                Refresh Data
              </button>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}

export default App;
