import React, { useState, useEffect, useCallback } from 'react';

function ApiComponent({ fetchData }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await fetchData();
      setData(result);
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [fetchData]);

  useEffect(() => {
    // Auto-fetch on mount for testing purposes
    handleFetch();
  }, [handleFetch]);

  return (
    <div data-testid="api-component">
      <button 
        onClick={handleFetch}
        disabled={loading}
        data-testid="fetch-button"
      >
        {loading ? 'Loading...' : 'Fetch Data'}
      </button>

      {loading && (
        <div data-testid="loading-indicator">
          Loading data...
        </div>
      )}

      {error && (
        <div data-testid="error-message" className="error">
          Error: {error}
        </div>
      )}

      {data && !loading && (
        <div data-testid="success-data">
          <h3>Data:</h3>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default ApiComponent;

