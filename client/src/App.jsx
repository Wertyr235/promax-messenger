import { useState, useEffect } from 'react'
import Auth from './components/Auth'
import Chat from './components/Chat'
import { io } from 'socket.io-client'
import { SOCKET_URL } from './config'

function App() {
  const [user, setUser] = useState(null)
  const [socket, setSocket] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Clear any old session data on app load
    // User will need to login fresh
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setLoading(false)
  }, [])

  const connectSocket = (token) => {
    console.log('Connecting to socket at:', SOCKET_URL)
    
    const newSocket = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket', 'polling']
    })

    newSocket.on('connect', () => {
      console.log('Socket connected successfully!')
    })

    newSocket.on('connect_error', (error) => {
      console.error('Socket connection error:', error)
      // Don't logout immediately, socket will retry
    })

    newSocket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason)
    })

    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    connectSocket(token)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    if (socket) {
      socket.close()
      setSocket(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-primary-500 to-primary-700">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="h-screen">
      {!user ? (
        <Auth onLogin={handleLogin} />
      ) : (
        <Chat user={user} socket={socket} onLogout={handleLogout} />
      )}
    </div>
  )
}

export default App
