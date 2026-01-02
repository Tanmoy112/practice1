import React, { useState, useEffect, useCallback } from "react";

function ApiComponent({ fetchData, submitData }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [username, setUsername] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
  });

  const handleFetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      // Pass username to fetchData if it's a function that accepts parameters
      let result;
      if (typeof fetchData === "function") {
        // Check if function accepts parameters (length > 0 means it has parameters)
        if (fetchData.length > 0) {
          result = await fetchData(username);
        } else {
          result = await fetchData();
        }
      } else {
        result = await fetchData;
      }
      setData(result);
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  }, [fetchData, username]);

  useEffect(() => {
    // Auto-fetch on mount for testing purposes
    handleFetch();
  }, [handleFetch]);

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!submitData) {
      setError("Submit function not provided");
      return;
    }

    setSubmitting(true);
    setError(null);
    setSubmitSuccess(false);

    try {
      await submitData(formData);
      setSubmitSuccess(true);
      // Reset form
      setFormData({
        name: "",
        username: "",
        email: "",
      });
      // Refresh data after successful submit
      setTimeout(() => {
        handleFetch();
        setSubmitSuccess(false);
      }, 2000);
    } catch (err) {
      setError(err.message || "Failed to submit data");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="api-component" className="api-component">
      <div className="search-section">
        <div>
          <label htmlFor="username-input">Search Username:</label>
          <input
            type="text"
            id="username-input"
            name="username"
            value={username}
            onChange={handleUsernameChange}
            data-testid="username-input"
            placeholder="Enter username to search"
            aria-label="Username input"
          />
        </div>

        <button
          onClick={handleFetch}
          disabled={loading}
          data-testid="fetch-button"
          className="fetch-button"
        >
          {loading ? "Loading..." : "Fetch Data"}
        </button>
      </div>

      {submitData && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        >
          <h3>Add New User</h3>
          <form onSubmit={handleSubmit} data-testid="submit-form">
            <div>
              <label htmlFor="name-input">Name:</label>
              <input
                type="text"
                id="name-input"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                data-testid="name-input"
                placeholder="Enter name"
                required
                aria-label="Name input"
              />
            </div>

            <div>
              <label htmlFor="form-username-input">Username:</label>
              <input
                type="text"
                id="form-username-input"
                name="username"
                value={formData.username}
                onChange={handleFormChange}
                data-testid="form-username-input"
                placeholder="Enter username"
                required
                aria-label="Form username input"
              />
            </div>

            <div>
              <label htmlFor="email-input">Email:</label>
              <input
                type="email"
                id="email-input"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                data-testid="email-input"
                placeholder="Enter email"
                required
                aria-label="Email input"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              data-testid="submit-button"
            >
              {submitting ? "Submitting..." : "Submit to JSON Server"}
            </button>

            {submitSuccess && (
              <div
                data-testid="submit-success-message"
                style={{ color: "green", marginTop: "10px" }}
              >
                User added successfully!
              </div>
            )}
          </form>
        </div>
      )}

      {loading && (
        <div data-testid="loading-indicator" className="loading-indicator">
          Loading data...
        </div>
      )}

      {error && (
        <div data-testid="error-message" className="error">
          Error: {error}
        </div>
      )}

      {data && !loading && (
        <div data-testid="success-data" className="data-container">
          {username && (
            <p data-testid="username-display" className="search-info">
              Showing results for: <strong>{username}</strong>
            </p>
          )}
          {Array.isArray(data) ? (
            <div className="cards-grid">
              {data.length > 0 ? (
                data.map((item, index) => (
                  <div key={item.id || index} className="card" data-testid={`user-card-${item.id || index}`}>
                    <div className="card-header">
                      <h3 className="card-title">{item.name || 'N/A'}</h3>
                      <span className={`status-badge ${item.status === 'active' ? 'active' : 'inactive'}`}>
                        {item.status || 'N/A'}
                      </span>
                    </div>
                    <div className="card-body">
                      <div className="card-field">
                        <span className="field-label">Username:</span>
                        <span className="field-value">{item.username || 'N/A'}</span>
                      </div>
                      <div className="card-field">
                        <span className="field-label">Email:</span>
                        <span className="field-value">{item.email || 'N/A'}</span>
                      </div>
                      {item.createdAt && (
                        <div className="card-field">
                          <span className="field-label">Created:</span>
                          <span className="field-value">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-data">No users found</p>
              )}
            </div>
          ) : (
            <div className="card" data-testid="user-card">
              <div className="card-header">
                <h3 className="card-title">{data.name || 'N/A'}</h3>
                <span className={`status-badge ${data.status === 'active' ? 'active' : 'inactive'}`}>
                  {data.status || 'N/A'}
                </span>
              </div>
              <div className="card-body">
                <div className="card-field">
                  <span className="field-label">Username:</span>
                  <span className="field-value">{data.username || 'N/A'}</span>
                </div>
                <div className="card-field">
                  <span className="field-label">Email:</span>
                  <span className="field-value">{data.email || 'N/A'}</span>
                </div>
                {data.id && (
                  <div className="card-field">
                    <span className="field-label">ID:</span>
                    <span className="field-value">{data.id}</span>
                  </div>
                )}
                {data.createdAt && (
                  <div className="card-field">
                    <span className="field-label">Created:</span>
                    <span className="field-value">
                      {new Date(data.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ApiComponent;
