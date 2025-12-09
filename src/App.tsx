import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import UserProfile from './components/UserProfile'
import SquadsDropdown from './components/SquadsDropdown'
import Home from './pages/Home'
import Squads from './pages/Squads'
import ChatHistory from './pages/ChatHistory'

function App() {
  const location = useLocation()
  const showSquadsDropdown = location.pathname === '/'

  return (
    <div className="flex h-screen bg-[#0f0f0f] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col relative">
        {showSquadsDropdown && <SquadsDropdown />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/squads" element={<Squads />} />
          <Route path="/chat-history" element={<ChatHistory />} />
        </Routes>
      </div>
      <UserProfile />
    </div>
  )
}

export default App