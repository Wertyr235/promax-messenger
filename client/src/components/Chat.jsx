import { useState, useEffect, useRef } from 'react'
import { Send, LogOut, Users, MessageCircle } from 'lucide-react'
import MessageList from './MessageList'
import UserList from './UserList'
import { API_URL } from '../config'

export default function Chat({ user, socket, onLogout }) {
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [onlineUsers, setOnlineUsers] = useState([])
  const [typingUsers, setTypingUsers] = useState(new Set())
  const [showUserList, setShowUserList] = useState(false)
  const typingTimeoutRef = useRef(null)

  useEffect(() => {
    if (!socket) {
      console.log('Socket not connected yet')
      return
    }

    console.log('Socket connected, setting up listeners')

    // Fetch initial messages
    fetch(`${API_URL}/api/messages`)
      .then(res => res.json())
      .then(data => setMessages(data))
      .catch(err => console.error('Error fetching messages:', err))

    // Socket event listeners
    socket.on('new_message', (message) => {
      setMessages(prev => [...prev, message])
    })

    socket.on('online_users', (users) => {
      setOnlineUsers(users)
    })

    socket.on('user_status', (data) => {
      // Update user status
      console.log(`User ${data.username} is ${data.online ? 'online' : 'offline'}`)
    })

    socket.on('user_typing', (data) => {
      if (data.isTyping) {
        setTypingUsers(prev => new Set(prev).add(data.username))
      } else {
        setTypingUsers(prev => {
          const newSet = new Set(prev)
          newSet.delete(data.username)
          return newSet
        })
      }
    })

    return () => {
      socket.off('new_message')
      socket.off('online_users')
      socket.off('user_status')
      socket.off('user_typing')
    }
  }, [socket])

  const handleSendMessage = (e) => {
    e.preventDefault()
    
    if (!newMessage.trim() || !socket) return

    socket.emit('send_message', { text: newMessage })
    setNewMessage('')
    
    // Stop typing indicator
    socket.emit('typing', { isTyping: false })
  }

  const handleTyping = (e) => {
    setNewMessage(e.target.value)

    if (!socket) return

    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    // Emit typing event
    socket.emit('typing', { isTyping: true })

    // Set timeout to stop typing
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('typing', { isTyping: false })
    }, 1000)
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar - Hidden on mobile by default */}
      <div className={`${showUserList ? 'block' : 'hidden'} md:block w-full md:w-80 bg-white border-r border-gray-200 flex flex-col absolute md:relative z-10 h-full`}>
        {/* Sidebar Header */}
        <div className="bg-primary-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center">
            <MessageCircle className="w-6 h-6 mr-2" />
            <h1 className="text-xl font-bold">ProMax</h1>
          </div>
          <button
            onClick={() => setShowUserList(false)}
            className="md:hidden text-white hover:bg-primary-700 p-2 rounded"
          >
            ✕
          </button>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-800">{user.displayName}</p>
              <p className="text-sm text-gray-500">@{user.username}</p>
            </div>
            <button
              onClick={onLogout}
              className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Online Users */}
        <UserList onlineUsers={onlineUsers} currentUserId={user.id} />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => setShowUserList(true)}
              className="md:hidden mr-3 text-gray-600 hover:bg-gray-100 p-2 rounded"
            >
              <Users className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-semibold text-gray-800">General Chat</h2>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            {onlineUsers.length} online
          </div>
        </div>

        {/* Messages */}
        <MessageList messages={messages} currentUserId={user.id} typingUsers={typingUsers} />

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 p-4">
          <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={handleTyping}
              placeholder="Type a message..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
            <button
              type="submit"
              disabled={!newMessage.trim()}
              className="bg-primary-500 hover:bg-primary-600 text-white p-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
