# Express.js Authentication Server

A secure Express.js server with JWT-based authentication API.

## Features

- ✅ User Registration
- ✅ User Login
- ✅ JWT Token Authentication
- ✅ Password Hashing with bcrypt
- ✅ Protected Routes Middleware
- ✅ JSON-based User Storage

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (optional):
```env
PORT=5000
JWT_SECRET=your-secret-key-change-this-in-production
```

If you don't create a `.env` file, the server will use default values.

## Running the Server

```bash
npm run server:auth
```

The server will start on `http://localhost:5000` by default.

## API Endpoints

### 1. Register User
**POST** `/api/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"  // optional, defaults to email username
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `400` - Missing email or password, or password too short (< 6 characters)
- `409` - User with email already exists
- `500` - Internal server error

---

### 2. Login
**POST** `/api/auth/login`

Authenticate a user and receive a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `400` - Missing email or password
- `401` - Invalid email or password
- `500` - Internal server error

---

### 3. Get Current User
**GET** `/api/auth/me`

Get the current authenticated user's information.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

**Error Responses:**
- `401` - Missing or invalid token
- `404` - User not found
- `500` - Internal server error

---

### 4. Protected Route Example
**GET** `/api/profile`

Example of a protected route using the authentication middleware.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "message": "Protected route accessed successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

---

### 5. Health Check
**GET** `/health`

Check if the server is running.

**Success Response (200):**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## Usage Examples

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Get Current User:**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Access Protected Route:**
```bash
curl -X GET http://localhost:5000/api/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using JavaScript (fetch)

```javascript
// Register
const registerResponse = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'password123',
    name: 'Test User'
  })
});
const registerData = await registerResponse.json();
const token = registerData.data.token;

// Login
const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'password123'
  })
});
const loginData = await loginResponse.json();

// Get Current User
const meResponse = await fetch('http://localhost:5000/api/auth/me', {
  headers: { 'Authorization': `Bearer ${token}` }
});
const meData = await meResponse.json();

// Access Protected Route
const profileResponse = await fetch('http://localhost:5000/api/profile', {
  headers: { 'Authorization': `Bearer ${token}` }
});
const profileData = await profileResponse.json();
```

## Project Structure

```
server/
├── index.js              # Main server file
├── config.js             # Configuration (JWT secret, port)
├── routes/
│   └── auth.js          # Authentication routes
├── middleware/
│   └── auth.js          # JWT authentication middleware
└── models/
    └── user.js          # User storage and management
```

## Security Notes

1. **JWT Secret**: Change the JWT_SECRET in production to a strong, random string
2. **Password Hashing**: Passwords are hashed using bcrypt with 10 salt rounds
3. **Token Expiration**: JWT tokens expire after 24 hours
4. **CORS**: Currently enabled for all origins (configure for production)

## Data Storage

User data is stored in `server-data/users.json`. This is a simple JSON-based storage solution suitable for development. For production, consider using a proper database (MongoDB, PostgreSQL, etc.).

## License

MIT

