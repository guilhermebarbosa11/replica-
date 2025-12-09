import { useState } from 'react'
import { ChevronDown, Sparkles, User, Settings, LogOut } from 'lucide-react'

function UserProfile() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="absolute bottom-4 left-4 z-50">
      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute bottom-full left-0 w-[400px] bg-[#1c1c1c] border border-[#2d2d2d] rounded-2xl shadow-2xl overflow-hidden mb-2">
          {/* User Info */}
          <div className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center overflow-hidden">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=shadcn"
                  alt="User avatar"
                  className="w-full h-full"
                />
              </div>
              <div>
                <div className="font-semibold text-[17px] text-white">shadcn</div>
                <div className="text-[14px] text-gray-400">m@example.com</div>
              </div>
            </div>

            {/* Upgrade Button */}
            <button className="w-full bg-white text-black font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors text-[15px]">
              <Sparkles className="w-[18px] h-[18px]" />
              Upgrade Now
            </button>

            {/* Credits */}
            <div className="mt-5">
              <div className="text-[14px] text-gray-400 mb-2.5">10% daily credits used</div>
              <div className="w-full bg-[#2d2d2d] rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="px-3 pb-3">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-[15px] text-gray-300 hover:bg-[#2d2d2d] rounded-xl transition-colors">
              <User className="w-[18px] h-[18px]" />
              <span>Account</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-[15px] text-gray-300 hover:bg-[#2d2d2d] rounded-xl transition-colors">
              <Settings className="w-[18px] h-[18px]" />
              <span>Settings</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-[15px] text-red-500 hover:bg-[#2d2d2d] rounded-xl transition-colors">
              <LogOut className="w-[18px] h-[18px]" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      )}

      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3 py-2 bg-[#1c1c1c] hover:bg-[#2d2d2d] border border-[#2d2d2d] rounded-xl transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center overflow-hidden">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=shadcn"
            alt="User avatar"
            className="w-full h-full"
          />
        </div>
        <div className="text-left">
          <div className="text-[13px] font-medium text-white">shadcn</div>
          <div className="text-[12px] text-gray-400">m@example.com</div>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
    </div>
  )
}

export default UserProfile