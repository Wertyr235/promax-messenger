import { useState, useEffect, useRef } from 'react'
import { Phone, PhoneOff, Video, VideoOff, Mic, MicOff, Users } from 'lucide-react'
import Peer from 'simple-peer'

export default function CallInterface({ user, socket, onlineUsers }) {
  const [inCall, setInCall] = useState(false)
  const [calling, setCalling] = useState(false)
  const [receivingCall, setReceivingCall] = useState(false)
  const [caller, setCaller] = useState('')
  const [callerSignal, setCallerSignal] = useState(null)
  const [videoEnabled, setVideoEnabled] = useState(true)
  const [audioEnabled, setAudioEnabled] = useState(true)
  
  const myVideo = useRef()
  const userVideo = useRef()
  const connectionRef = useRef()
  const streamRef = useRef()

  useEffect(() => {
    if (!socket) return

    socket.on('call_user', (data) => {
      setReceivingCall(true)
      setCaller(data.from)
      setCallerSignal(data.signal)
    })

    socket.on('call_accepted', (signal) => {
      connectionRef.current.signal(signal)
      setInCall(true)
      setCalling(false)
    })

    socket.on('call_ended', () => {
      endCall()
    })

    return () => {
      socket.off('call_user')
      socket.off('call_accepted')
      socket.off('call_ended')
    }
  }, [socket])

  const startCall = async (userId) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoEnabled,
        audio: audioEnabled
      })

      streamRef.current = stream
      if (myVideo.current) {
        myVideo.current.srcObject = stream
      }

      const peer = new Peer({
        initiator: true,
        trickle: false,
        stream: stream
      })

      peer.on('signal', (signal) => {
        socket.emit('call_user', {
          userToCall: userId,
          signalData: signal,
          from: user.id,
          name: user.displayName
        })
      })

      peer.on('stream', (remoteStream) => {
        if (userVideo.current) {
          userVideo.current.srcObject = remoteStream
        }
      })

      connectionRef.current = peer
      setCalling(true)
    } catch (error) {
      console.error('Error accessing media devices:', error)
      alert('Не удалось получить доступ к камере/микрофону')
    }
  }

  const answerCall = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoEnabled,
        audio: audioEnabled
      })

      streamRef.current = stream
      if (myVideo.current) {
        myVideo.current.srcObject = stream
      }

      const peer = new Peer({
        initiator: false,
        trickle: false,
        stream: stream
      })

      peer.on('signal', (signal) => {
        socket.emit('answer_call', {
          signal: signal,
          to: caller
        })
      })

      peer.on('stream', (remoteStream) => {
        if (userVideo.current) {
          userVideo.current.srcObject = remoteStream
        }
      })

      peer.signal(callerSignal)
      connectionRef.current = peer
      setInCall(true)
      setReceivingCall(false)
    } catch (error) {
      console.error('Error accessing media devices:', error)
      alert('Не удалось получить доступ к камере/микрофону')
    }
  }

  const endCall = () => {
    if (connectionRef.current) {
      connectionRef.current.destroy()
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
    }
    
    socket.emit('end_call', { to: caller })
    
    setInCall(false)
    setCalling(false)
    setReceivingCall(false)
    setCaller('')
    setCallerSignal(null)
  }

  const toggleVideo = () => {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0]
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled
        setVideoEnabled(videoTrack.enabled)
      }
    }
  }

  const toggleAudio = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0]
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled
        setAudioEnabled(audioTrack.enabled)
      }
    }
  }

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">ProMax Calls</h1>
            <p className="text-gray-400 text-sm">{user.displayName}</p>
          </div>
          <div className="flex items-center text-green-400">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm">{onlineUsers.length} онлайн</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Sidebar - Online Users */}
        {!inCall && !calling && (
          <div className="w-80 bg-gray-800 border-r border-gray-700 p-4 overflow-y-auto">
            <div className="flex items-center text-gray-300 mb-4">
              <Users className="w-5 h-5 mr-2" />
              <h2 className="font-semibold">Пользователи онлайн</h2>
            </div>
            
            <div className="space-y-2">
              {onlineUsers.filter(u => u.userId !== user.id).map((onlineUser) => (
                <div
                  key={onlineUser.userId}
                  className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 transition cursor-pointer"
                  onClick={() => startCall(onlineUser.userId)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {onlineUser.username.charAt(0).toUpperCase()}
                      </div>
                      <div className="ml-3">
                        <p className="font-medium text-white">{onlineUser.username}</p>
                        <p className="text-xs text-green-400">Онлайн</p>
                      </div>
                    </div>
                    <button className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full transition">
                      <Phone className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
              
              {onlineUsers.filter(u => u.userId !== user.id).length === 0 && (
                <div className="text-center text-gray-400 py-8">
                  <p>Нет пользователей онлайн</p>
                  <p className="text-sm mt-2">Пригласите друзей!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Video Area */}
        <div className="flex-1 relative bg-black">
          {!inCall && !calling && !receivingCall && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <Phone className="w-24 h-24 mx-auto mb-4 opacity-50" />
                <p className="text-xl">Выберите пользователя для звонка</p>
              </div>
            </div>
          )}

          {calling && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
              <div className="text-center text-white">
                <div className="w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Phone className="w-12 h-12" />
                </div>
                <p className="text-2xl mb-2">Звоним...</p>
                <button
                  onClick={endCall}
                  className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full transition"
                >
                  Отменить
                </button>
              </div>
            </div>
          )}

          {receivingCall && !inCall && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-50">
              <div className="text-center text-white">
                <div className="w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <Phone className="w-12 h-12" />
                </div>
                <p className="text-2xl mb-2">Входящий звонок</p>
                <p className="text-gray-400 mb-6">от {caller}</p>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={answerCall}
                    className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full transition flex items-center"
                  >
                    <Phone className="w-6 h-6 mr-2" />
                    Ответить
                  </button>
                  <button
                    onClick={() => setReceivingCall(false)}
                    className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full transition flex items-center"
                  >
                    <PhoneOff className="w-6 h-6 mr-2" />
                    Отклонить
                  </button>
                </div>
              </div>
            </div>
          )}

          {inCall && (
            <>
              {/* Remote Video (Large) */}
              <video
                ref={userVideo}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />

              {/* My Video (Small, Picture-in-Picture) */}
              <div className="absolute top-4 right-4 w-64 h-48 bg-gray-800 rounded-lg overflow-hidden shadow-2xl border-2 border-gray-600">
                <video
                  ref={myVideo}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Controls */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
                <button
                  onClick={toggleAudio}
                  className={`${audioEnabled ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-500 hover:bg-red-600'} text-white p-4 rounded-full transition`}
                  title={audioEnabled ? 'Выключить микрофон' : 'Включить микрофон'}
                >
                  {audioEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                </button>

                <button
                  onClick={toggleVideo}
                  className={`${videoEnabled ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-500 hover:bg-red-600'} text-white p-4 rounded-full transition`}
                  title={videoEnabled ? 'Выключить камеру' : 'Включить камеру'}
                >
                  {videoEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
                </button>

                <button
                  onClick={endCall}
                  className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-full transition"
                  title="Завершить звонок"
                >
                  <PhoneOff className="w-6 h-6" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
