import { Search, Settings, Trash2 } from 'lucide-react'

interface Squad {
  id: string
  name: string
  icon: string
  color: string
  date: string
  agentCount: number
  description: string
  agents: string[]
}

function Squads() {
  const squads: Squad[] = [
    {
      id: '1',
      name: 'Experience',
      icon: '🎯',
      color: 'from-purple-500 to-blue-500',
      date: 'Dec 15, 2024',
      agentCount: 3,
      description: 'Developed innovative solutions for client projects, enhancing user engagement and satisfaction...',
      agents: ['Research Agent', 'Content Creator', 'Data Analyst'],
    },
    {
      id: '2',
      name: 'Education',
      icon: '📚',
      color: 'from-green-500 to-emerald-500',
      date: 'Dec 10, 2024',
      agentCount: 2,
      description: 'Developed innovative solutions for client projects, enhancing user engagement and satisfaction...',
      agents: ['Learning Assistant', 'Tutorial Creator'],
    },
    {
      id: '3',
      name: 'Skills',
      icon: '💡',
      color: 'from-cyan-500 to-blue-500',
      date: 'Dec 5, 2024',
      agentCount: 3,
      description: 'Developed innovative solutions for client projects, enhancing user engagement and satisfaction...',
      agents: ['Code Helper', 'Debug Assistant', 'Test Generator'],
    },
  ]

  return (
    <div className="flex-1 flex flex-col p-12 bg-[#0f0f0f]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[40px] font-bold text-white mb-2">Squads</h1>
        <p className="text-[15px] text-gray-400">Discover the ideal agent to simplify your workflow.</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-[800px]">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-[18px] h-[18px] text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-[#1c1c1c] border border-[#2d2d2d] rounded-xl pl-11 pr-4 py-3 text-[15px] text-white placeholder-gray-500 outline-none focus:border-gray-600 transition-colors"
          />
        </div>
      </div>

      {/* Create Squad Section */}
      <div className="bg-[#1c1c1c] border border-[#2d2d2d] rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[17px] font-semibold text-white mb-1">
              Combine Agents into Squads to get more done.
            </h2>
            <p className="text-[14px] text-gray-400">
              Create coordinated groups that handle multi-step tasks with ease.
            </p>
          </div>
          <button className="px-5 py-2.5 bg-white text-black font-semibold text-[14px] rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
            Create Squad
          </button>
        </div>
      </div>

      {/* Squads List */}
      <div className="space-y-4">
        {squads.map((squad) => (
          <div
            key={squad.id}
            className="bg-[#1c1c1c] border border-[#2d2d2d] rounded-xl p-6 hover:border-gray-600 transition-all"
          >
            <div className="flex items-start gap-4">
              {/* Squad Icon */}
              <div className={`w-12 h-12 bg-gradient-to-br ${squad.color} rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}>
                {squad.icon}
              </div>

              {/* Squad Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-[17px] font-semibold text-white mb-1">{squad.name}</h3>
                    <div className="flex items-center gap-3 text-[13px] text-gray-400">
                      <span>{squad.date}</span>
                      <span>•</span>
                      <span>{squad.agentCount} Agents</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-2 hover:bg-[#2d2d2d] rounded-lg transition-colors">
                      <Settings className="w-[18px] h-[18px] text-gray-400" />
                    </button>
                    <button className="p-2 hover:bg-[#2d2d2d] rounded-lg transition-colors">
                      <Trash2 className="w-[18px] h-[18px] text-gray-400" />
                    </button>
                  </div>
                </div>

                <p className="text-[14px] text-gray-400 mb-4">{squad.description}</p>

                {/* Agents */}
                <div>
                  <div className="text-[12px] text-gray-500 mb-2">Agents</div>
                  <div className="flex flex-wrap gap-2">
                    {squad.agents.map((agent, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-[#2d2d2d] text-white text-[13px] rounded-lg"
                      >
                        {agent}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Squads