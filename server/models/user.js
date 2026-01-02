const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, '../../server-data/users.json');

// Ensure directory and file exist
const ensureUsersFile = () => {
  const dir = path.dirname(USERS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
  }
};

// Initialize users file
ensureUsersFile();

// Read users from file
const readUsers = () => {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading users file:', error);
    return [];
  }
};

// Write users to file
const writeUsers = (users) => {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Error writing users file:', error);
    throw error;
  }
};

// Create a new user
const createUser = (userData) => {
  const users = readUsers();
  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    email: userData.email,
    password: userData.password,
    name: userData.name || userData.email.split('@')[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  users.push(newUser);
  writeUsers(users);
  
  return newUser;
};

// Find user by email
const findUserByEmail = (email) => {
  const users = readUsers();
  return users.find(user => user.email === email) || null;
};

// Find user by ID
const findUserById = (id) => {
  const users = readUsers();
  return users.find(user => user.id === id) || null;
};

// Get all users (for admin purposes, should be protected)
const getAllUsers = () => {
  return readUsers();
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  getAllUsers
};

