import { Search, Plus } from 'lucide-react'

function ChatHistory() {
  return (
    <div className="flex h-full bg-[#0f0f0f]">
      {/* Sidebar */}
      <div className="w-[320px] bg-[#1a1a1a] border-r border-[#2d2d2d] flex flex-col">
        {/* Header */}
        <div className="p-6">
          <h1 className="text-[28px] font-bold text-white mb-5">Chat History</h1>
          
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-[16px] h-[16px] text-gray-400" />
            <input
              type="text"
              placeholder="Type to search..."
              className="w-full bg-[#1c1c1c] border border-[#2d2d2d] rounded-lg pl-10 pr-4 py-2.5 text-[14px] text-white placeholder-gray-500 outline-none focus:border-gray-600 transition-colors"
            />
          </div>

          {/* New Chat Button */}
          <button className="w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-gray-100 transition-colors text-[15px]">
            New Chat
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#2d2d2d]">
          <button className="flex-1 py-3 text-[14px] font-medium text-white border-b-2 border-white">
            All
          </button>
          <button className="flex-1 py-3 text-[14px] font-medium text-gray-400 hover:text-white transition-colors">
            Favorites
          </button>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <p className="text-gray-500 text-[14px]">No conversations yet</p>
          </div>
        </div>
      </div>

      {/* Main Content - Empty State */}
      <div className="flex-1 flex items-center justify-center bg-[#0f0f0f]">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Plus className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-[26px] font-bold text-white mb-2">Start a new conversation</h2>
          <p className="text-[15px] text-gray-400 mb-6">
            Select "New Chat" to begin or choose from your chat history
          </p>
          <button className="px-6 py-3 bg-white text-black font-semibold text-[15px] rounded-xl hover:bg-gray-100 transition-colors">
            New Chat
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatHistory