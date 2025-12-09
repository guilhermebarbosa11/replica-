import { Link, useLocation } from 'react-router-dom'
import { MessageSquare, Users, Folder, Tag, Sparkles, LayoutGrid } from 'lucide-react'

interface MenuItem {
  icon: React.ComponentType<{ className?: string }>
  label: string
  path: string
}

function Sidebar() {
  const location = useLocation()

  const menuItems: MenuItem[] = [
    { icon: MessageSquare, label: 'Chat History', path: '/chat-history' },
    { icon: Users, label: 'Squads', path: '/squads' },
    { icon: Folder, label: 'Folders', path: '/folders' },
    { icon: Tag, label: 'Tags', path: '/tags' },
    { icon: LayoutGrid, label: 'Prompts Gallery', path: '/prompts-gallery' },
  ]

  return (
    <div className="w-64 bg-[#1a1a1a] border-r border-[#2d2d2d] flex flex-col">
      {/* Logo */}
      <div className="p-4 flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-medium text-white">magic</span>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-3 pt-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 transition-colors ${
                isActive
                  ? 'bg-[#2d2d2d] text-white'
                  : 'text-gray-400 hover:bg-[#2d2d2d] hover:text-white'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" />
              <span className="text-[14px] font-normal">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

export default Sidebar