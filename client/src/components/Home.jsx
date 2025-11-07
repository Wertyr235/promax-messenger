import { useState, useEffect } from 'react'
import { Phone, Video, Lock, Link as LinkIcon } from 'lucide-react'

export default function Home({ onCreateRoom, onJoinRoom }) {
  const [roomCode, setRoomCode] = useState('')
  const [showJoin, setShowJoin] = useState(false)

  // Check if URL has room code
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const room = params.get('room')
    if (room) {
      setRoomCode(room)
      setShowJoin(true)
    }
  }, [])

  const generateRoomCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase()
    return code
  }

  const handleCreateRoom = () => {
    const code = generateRoomCode()
    onCreateRoom(code)
  }

  const handleJoinRoom = () => {
    if (roomCode.trim()) {
      onJoinRoom(roomCode.trim().toUpperCase())
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white rounded-full p-6 shadow-2xl mb-4">
            <Video className="w-16 h-16 text-blue-500" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-2">ProMax</h1>
          <p className="text-white/90 text-lg">Зашифрованные видео звонки</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {!showJoin ? (
            <>
              {/* Create Room */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Начать звонок
                </h2>
                <p className="text-gray-600">
                  Создайте комнату и пригласите собеседника
                </p>
              </div>

              <button
                onClick={handleCreateRoom}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4 px-6 rounded-xl transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-3 mb-4"
              >
                <Phone className="w-6 h-6" />
                Создать комнату
              </button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">или</span>
                </div>
              </div>

              {/* Join Room Button */}
              <button
                onClick={() => setShowJoin(true)}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-4 px-6 rounded-xl transition flex items-center justify-center gap-3"
              >
                <LinkIcon className="w-5 h-5" />
                Присоединиться по коду
              </button>
            </>
          ) : (
            <>
              {/* Join Room */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Присоединиться
                </h2>
                <p className="text-gray-600">
                  Введите код комнаты
                </p>
              </div>

              <input
                type="text"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="Введите код (например: ABC123)"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-center text-lg font-mono uppercase mb-4"
                maxLength={6}
              />

              <button
                onClick={handleJoinRoom}
                disabled={!roomCode.trim()}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-3 mb-3"
              >
                <Phone className="w-6 h-6" />
                Присоединиться
              </button>

              <button
                onClick={() => {
                  setShowJoin(false)
                  setRoomCode('')
                }}
                className="w-full text-gray-600 hover:text-gray-800 py-2 transition"
              >
                Назад
              </button>
            </>
          )}

          {/* Features */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 gap-3 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Lock className="w-4 h-4 text-green-500" />
                <span>Сквозное шифрование</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Video className="w-4 h-4 text-blue-500" />
                <span>HD видео и аудио</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <LinkIcon className="w-4 h-4 text-purple-500" />
                <span>Простой обмен ссылками</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-white/80 text-sm">
          <p>Бесплатно • Без регистрации • Безопасно</p>
        </div>
      </div>
    </div>
  )
}
