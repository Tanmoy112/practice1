import "./App.css";
import ApiComponent from "./components/ApiComponent";

// API URL for JSON Server (default port 3001)
const API_BASE_URL = 'http://localhost:3001';

// Fetch data from JSON Server API
const fetchDataFromApi = async (username) => {
  try {
    let url = `${API_BASE_URL}/users`;
    
    // If username is provided, filter by username
    if (username && username.trim() !== '') {
      url += `?username=${encodeURIComponent(username.trim())}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // If filtering by username, return the first match or the array
    // If no username provided, return all users or first user
    if (Array.isArray(data)) {
      return username && username.trim() !== '' 
        ? data[0] || { message: 'User not found', username }
        : data; // Return all users if no username specified
    }
    
    return data;
  } catch (error) {
    // If JSON Server is not running, provide a helpful error
    if (error.message.includes('fetch')) {
      throw new Error('Cannot connect to API server. Make sure JSON Server is running on port 3001. Run: npm run server');
    }
    throw error;
  }
};

// Submit data to JSON Server API (POST)
const submitDataToApi = async (userData) => {
  try {
    console.log('Submitting data to:', `${API_BASE_URL}/users`);
    console.log('Data being submitted:', userData);
    
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...userData,
        status: 'active',
        createdAt: new Date().toISOString()
      }),
    });

    console.log('Response status:', response.status);
    console.log('Response ok:', response.ok);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error response:', errorText);
      
      if (response.status === 404) {
        throw new Error(`Endpoint not found (404). Make sure JSON Server is running and the '/users' endpoint exists. Run: npm run server`);
      }
      throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log('Success! Created user:', data);
    return data;
  } catch (error) {
    console.error('Submit error:', error);
    if (error.message.includes('fetch') || error.message.includes('Failed to fetch')) {
      throw new Error('Cannot connect to API server. Make sure JSON Server is running on port 3001. Run: npm run server');
    }
    throw error;
  }
};

export default function App() {
  return (
    <div className="App">
      <h1>React Testing Practice</h1>
      <p>Make sure JSON Server is running: <code>npm run server</code></p>
      <ApiComponent fetchData={fetchDataFromApi} submitData={submitDataToApi} />
    </div>
  );
}
