import { useState } from 'react'
import Home from './components/Home'
import CallRoom from './components/CallRoom'

function App() {
  const [currentRoom, setCurrentRoom] = useState(null)
  const [isHost, setIsHost] = useState(false)

  const handleCreateRoom = (roomCode) => {
    setCurrentRoom(roomCode)
    setIsHost(true)
    // Update URL
    window.history.pushState({}, '', `?room=${roomCode}`)
  }

  const handleJoinRoom = (roomCode) => {
    setCurrentRoom(roomCode)
    setIsHost(false)
    // Update URL
    window.history.pushState({}, '', `?room=${roomCode}`)
  }

  const handleLeaveRoom = () => {
    setCurrentRoom(null)
    setIsHost(false)
    // Clear URL
    window.history.pushState({}, '', '/')
  }

  return (
    <div className="h-screen">
      {!currentRoom ? (
        <Home onCreateRoom={handleCreateRoom} onJoinRoom={handleJoinRoom} />
      ) : (
        <CallRoom roomCode={currentRoom} isHost={isHost} onLeave={handleLeaveRoom} />
      )}
    </div>
  )
}

export default App
