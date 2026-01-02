# React Testing Practice Project

This project demonstrates comprehensive React testing practices including component testing, form testing, and API mocking.

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## 🚀 Quick Start - Import to Local Machine

### Prerequisites
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

### Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd /path/to/practice1
   ```
   Or if you're copying/cloning the project:
   ```bash
   cd practice1
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   This will install all required packages listed in `package.json` including React, React Testing Library, and other dependencies.

3. **Verify installation:**
   ```bash
   npm test -- --watchAll=false
   ```
   You should see all 50 tests passing.

### Running the Project

**Start JSON Server (required for API calls):**
```bash
npm run server
```

This will:
- Start JSON Server on [http://localhost:3001](http://localhost:3001)
- Use `db.json` as the database
- Provide REST API endpoints: `/users`, `/posts`, etc.

**Start the development server:**
```bash
npm start
```

This will:
- Start the React development server
- Open [http://localhost:3000](http://localhost:3000) in your browser
- Enable hot-reloading (page updates automatically when you save changes)

**Start Express Authentication Server:**
```bash
npm run server:auth
```

This will:
- Start the Express.js authentication server on [http://localhost:5000](http://localhost:5000)
- Provides JWT-based authentication API endpoints
- See `server/README.md` for detailed API documentation

**Note:** You can run multiple servers:
- Terminal 1: `npm run server` (JSON Server on port 3001)
- Terminal 2: `npm run server:auth` (Express Auth Server on port 5000)
- Terminal 3: `npm start` (React app on port 3000)

**Run tests:**
```bash
# Run tests in watch mode (interactive)
npm test

# Run tests once without watch mode
npm test -- --watchAll=false

# Run tests with coverage
npm test -- --coverage --watchAll=false
```

**Build for production:**
```bash
npm run build
```

## 📁 Project Structure

```
practice1/
├── server/                             # Express.js Authentication Server
│   ├── index.js                       # Main server file
│   ├── config.js                      # Configuration
│   ├── routes/
│   │   └── auth.js                    # Authentication routes
│   ├── middleware/
│   │   └── auth.js                    # JWT middleware
│   ├── models/
│   │   └── user.js                    # User storage
│   └── README.md                      # Server documentation
├── src/
│   ├── components/
│   │   ├── ButtonComponent.js          # Task 1: Button & conditional rendering
│   │   ├── ButtonComponent.test.js
│   │   ├── FormComponent.js            # Task 2: Form with validation
│   │   ├── FormComponent.test.js
│   │   ├── ApiComponent.js             # Task 3: API mocking
│   │   └── ApiComponent.test.js
│   ├── App.js
│   ├── App.test.js
│   └── ...
├── package.json
└── README.md
```

## 📝 Testing Tasks Included

### Task 1: Component Unit Tests
- ✅ Button click handling
- ✅ Conditional rendering
- ✅ Props-based rendering

### Task 2: Form Testing
- ✅ Input value changes
- ✅ Validation error messages
- ✅ Form submit behavior

### Task 3: Mock API Calls
- ✅ Mock fetch/axios calls
- ✅ Loading state
- ✅ Success state
- ✅ Error state

## 🌐 API Endpoints

### JSON Server API Endpoints

The JSON Server provides the following REST API endpoints:

- **GET /users** - Get all users
- **GET /users?username=johndoe** - Get user by username
- **GET /users/:id** - Get user by ID
- **POST /users** - Create a new user
- **PUT /users/:id** - Update a user
- **DELETE /users/:id** - Delete a user

The same endpoints are available for `/posts` as well.

### Express Authentication API Endpoints

The Express server provides JWT-based authentication:

- **POST /api/auth/register** - Register a new user
- **POST /api/auth/login** - Login and get JWT token
- **GET /api/auth/me** - Get current user (requires token)
- **GET /api/profile** - Example protected route (requires token)
- **GET /health** - Health check

**Quick Example:**
```bash
# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Access protected route (replace TOKEN with actual token)
curl -X GET http://localhost:5000/api/profile \
  -H "Authorization: Bearer TOKEN"
```

For detailed authentication API documentation, see [server/README.md](server/README.md).

### Example JSON Server API Calls:
```bash
# Get all users
curl http://localhost:3001/users

# Get user by username
curl http://localhost:3001/users?username=johndoe

# Get user by ID
curl http://localhost:3001/users/1
```

## 🛠️ Troubleshooting

**If you encounter dependency issues:**
```bash
# Delete node_modules and package-lock.json, then reinstall
rm -rf node_modules package-lock.json
npm install
```

**If tests fail:**
- Make sure you're using Node.js 14+ 
- Try clearing npm cache: `npm cache clean --force`
- Reinstall: `rm -rf node_modules && npm install`

**Port already in use:**
- Kill the process on port 3000, or
- Set a different port: `PORT=3001 npm start`

**JSON Server not running:**
- Make sure JSON Server is running on port 3001
- Check if port 3001 is available: `lsof -i :3001`
- If using a different port, update `API_BASE_URL` in `src/App.js`

**CORS errors:**
- JSON Server handles CORS automatically
- If you see CORS errors, make sure JSON Server is running on the correct port

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
