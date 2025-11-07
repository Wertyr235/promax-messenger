require('dotenv').config();
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const storage = require('./storage');

const app = express();
const server = http.createServer(app);

// Allow CORS from any origin in production
const allowedOrigins = process.env.NODE_ENV === 'production' 
  ? ['*'] 
  : ['http://localhost:5173', 'http://127.0.0.1:5173'];

const io = socketIo(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true
  }
});

const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'default_secret_change_this';

// Middleware
app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
app.use(express.json());

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
}

// Load data from files
const users = storage.loadUsers();
const messages = storage.loadMessages();
const onlineUsers = new Map();

console.log(`📚 Loaded ${users.size} users and ${messages.length} messages from storage`);

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, displayName } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    // Check if user exists
    const existingUser = Array.from(users.values()).find(u => u.username === username);
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();
    
    const user = {
      id: userId,
      username,
      password: hashedPassword,
      displayName: displayName || username,
      createdAt: new Date().toISOString()
    };

    storage.addUser(users, userId, user);

    const token = jwt.sign({ userId, username }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = Array.from(users.values()).find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/users', (req, res) => {
  const userList = Array.from(users.values()).map(u => ({
    id: u.id,
    username: u.username,
    displayName: u.displayName,
    online: onlineUsers.has(u.id)
  }));
  res.json(userList);
});

app.get('/api/messages', (req, res) => {
  res.json(messages);
});

// Socket.IO
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) {
    return next(new Error('Authentication error'));
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    socket.userId = decoded.userId;
    socket.username = decoded.username;
    next();
  } catch (err) {
    next(new Error('Authentication error'));
  }
});

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.username} (${socket.userId})`);

  // Add user to online users
  onlineUsers.set(socket.userId, {
    socketId: socket.id,
    username: socket.username,
    userId: socket.userId
  });

  // Broadcast user online status
  io.emit('user_status', {
    userId: socket.userId,
    username: socket.username,
    online: true
  });

  // Send online users list
  const onlineUsersList = Array.from(onlineUsers.values()).map(u => ({
    userId: u.userId,
    username: u.username
  }));
  io.emit('online_users', onlineUsersList);

  // Handle new message
  socket.on('send_message', (data) => {
    const message = {
      id: uuidv4(),
      userId: socket.userId,
      username: socket.username,
      text: data.text,
      timestamp: new Date().toISOString()
    };

    storage.addMessage(messages, message);
    io.emit('new_message', message);
  });

  // Handle typing indicator
  socket.on('typing', (data) => {
    socket.broadcast.emit('user_typing', {
      userId: socket.userId,
      username: socket.username,
      isTyping: data.isTyping
    });
  });

  // Handle WebRTC signaling for calls
  socket.on('call_user', (data) => {
    const targetUser = onlineUsers.get(data.userToCall);
    if (targetUser) {
      io.to(targetUser.socketId).emit('call_user', {
        signal: data.signalData,
        from: data.from,
        name: data.name
      });
    }
  });

  socket.on('answer_call', (data) => {
    const targetUser = onlineUsers.get(data.to);
    if (targetUser) {
      io.to(targetUser.socketId).emit('call_accepted', data.signal);
    }
  });

  socket.on('end_call', (data) => {
    const targetUser = onlineUsers.get(data.to);
    if (targetUser) {
      io.to(targetUser.socketId).emit('call_ended');
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.username}`);
    onlineUsers.delete(socket.userId);

    io.emit('user_status', {
      userId: socket.userId,
      username: socket.username,
      online: false
    });

    const onlineUsersList = Array.from(onlineUsers.values()).map(u => ({
      userId: u.userId,
      username: u.username
    }));
    io.emit('online_users', onlineUsersList);
  });
});

app.get('/api', (req, res) => {
  res.json({ message: 'ProMax Messenger API', version: '1.0.0' });
});

// Serve React app for all other routes in production
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

server.listen(PORT, () => {
  console.log(`🚀 ProMax server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
});
