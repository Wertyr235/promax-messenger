const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize files if they don't exist
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify({}));
}

if (!fs.existsSync(MESSAGES_FILE)) {
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify([]));
}

// Load users from file
function loadUsers() {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    const usersObj = JSON.parse(data);
    const usersMap = new Map();
    
    Object.entries(usersObj).forEach(([id, user]) => {
      usersMap.set(id, user);
    });
    
    return usersMap;
  } catch (error) {
    console.error('Error loading users:', error);
    return new Map();
  }
}

// Save users to file
function saveUsers(usersMap) {
  try {
    const usersObj = {};
    usersMap.forEach((user, id) => {
      usersObj[id] = user;
    });
    
    fs.writeFileSync(USERS_FILE, JSON.stringify(usersObj, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving users:', error);
    return false;
  }
}

// Load messages from file
function loadMessages() {
  try {
    const data = fs.readFileSync(MESSAGES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading messages:', error);
    return [];
  }
}

// Save messages to file
function saveMessages(messages) {
  try {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving messages:', error);
    return false;
  }
}

// Add a single message
function addMessage(messages, message) {
  messages.push(message);
  saveMessages(messages);
  return messages;
}

// Add a single user
function addUser(usersMap, userId, user) {
  usersMap.set(userId, user);
  saveUsers(usersMap);
  return usersMap;
}

module.exports = {
  loadUsers,
  saveUsers,
  loadMessages,
  saveMessages,
  addMessage,
  addUser
};
