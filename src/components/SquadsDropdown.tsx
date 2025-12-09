import { useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'

interface Squad {
  id: string
  name: string
  icon: string
  color: string
  description: string
}

function SquadsDropdown() {
  const [isOpen, setIsOpen] = useState(false)

  const squads: Squad[] = [
    {
      id: '1',
      name: 'Experience',
      icon: '🎯',
      color: 'from-purple-500 to-blue-500',
      description: 'Developed innovative solutions for client projects, enh...',
    },
    {
      id: '2',
      name: 'Education',
      icon: '📚',
      color: 'from-green-500 to-emerald-500',
      description: 'Developed innovative solutions for client projects, enh...',
    },
    {
      id: '3',
      name: 'Skills',
      icon: '💡',
      color: 'from-cyan-500 to-blue-500',
      description: 'Developed innovative solutions for client projects, enh...',
    },
  ]

  return (
    <div className="absolute top-5 right-5 z-50">
      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-12 right-0 w-[380px] bg-[#1c1c1c] border border-[#2d2d2d] rounded-xl shadow-2xl overflow-hidden">
          {/* Search */}
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-[16px] h-[16px] text-gray-400" />
              <input
                type="text"
                placeholder="Type to search..."
                className="w-full bg-[#2d2d2d] border border-[#2d2d2d] rounded-lg pl-10 pr-4 py-2.5 text-[14px] text-white placeholder-gray-500 outline-none focus:border-gray-600 transition-colors"
              />
            </div>
          </div>

          {/* Squads List */}
          <div className="max-h-96 overflow-y-auto">
            {squads.map((squad) => (
              <button
                key={squad.id}
                className="w-full px-4 py-3 hover:bg-[#2d2d2d] transition-colors text-left"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${squad.color} rounded-lg flex items-center justify-center text-lg flex-shrink-0`}>
                    {squad.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[15px] text-white mb-0.5">{squad.name}</div>
                    <div className="text-[13px] text-gray-400 truncate">{squad.description}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2d2d2d] border border-[#2d2d2d] rounded-lg transition-colors"
      >
        <span className="text-[14px] font-medium text-white">Squads</span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
    </div>
  )
}

export default SquadsDropdown