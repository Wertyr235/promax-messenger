# ProMax Messenger

Modern real-time messenger application - works as **desktop app** or in browser.

🖥️ **Desktop Application** - runs as native Windows/Mac/Linux app  
🌐 **Web Version** - runs in any browser

## Features

- 💬 Real-time messaging with WebSocket
- 👥 User authentication and profiles
- 📱 Responsive design for mobile and desktop
- 🔔 Message notifications
- 👀 Online/offline status
- ⌨️ Typing indicators
- 🎨 Modern UI with TailwindCSS
- 💾 Persistent data storage (users and messages saved to files)

## Tech Stack

**Backend:**
- Node.js + Express
- Socket.IO for real-time communication
- JWT authentication

**Frontend:**
- React 18
- Vite
- TailwindCSS
- Socket.IO Client
- Lucide React (icons)

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
cd client && npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration

## Development

### Web Version (Browser):
Run both server and client in development mode:
```bash
npm run dev
```

Or run them separately:
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

### Desktop App (Electron):
```bash
# Run as desktop application
npm run electron:dev
```

See [ELECTRON-README.md](ELECTRON-README.md) for detailed Electron instructions.

## Production

Build the client:
```bash
npm run build
```

Start the server:
```bash
npm start
```

## Usage

1. Open http://localhost:5173 in your browser
2. Register a new account or login
3. Start chatting!

## Data Storage

User data and messages are automatically saved to JSON files in `server/data/`:
- `users.json` - registered users with encrypted passwords
- `messages.json` - chat message history

Data persists between server restarts. To reset all data, delete the `server/data/` folder.

## License

MIT
