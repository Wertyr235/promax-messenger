import { Users, Circle } from 'lucide-react'

export default function UserList({ onlineUsers, currentUserId }) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-4">
        <div className="flex items-center text-gray-600 mb-3">
          <Users className="w-5 h-5 mr-2" />
          <h3 className="font-semibold">Online Users ({onlineUsers.length})</h3>
        </div>
        
        <div className="space-y-2">
          {onlineUsers.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">No users online</p>
          ) : (
            onlineUsers.map((onlineUser) => {
              const isCurrentUser = onlineUser.userId === currentUserId

              return (
                <div
                  key={onlineUser.userId}
                  className={`flex items-center p-3 rounded-lg transition ${
                    isCurrentUser ? 'bg-primary-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="relative">
                    <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {onlineUser.username.charAt(0).toUpperCase()}
                    </div>
                    <Circle className="w-3 h-3 text-green-500 fill-green-500 absolute bottom-0 right-0" />
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="font-medium text-gray-800">
                      {onlineUser.username}
                      {isCurrentUser && (
                        <span className="text-xs text-primary-600 ml-2">(You)</span>
                      )}
                    </p>
                    <p className="text-xs text-green-600">Online</p>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
