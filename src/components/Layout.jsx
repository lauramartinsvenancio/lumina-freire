import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  BookOpen, BarChart2, Trophy, Settings, Library, LogOut, Flame,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Logo } from './Logo'

const navItems = [
  { to: '/trilha', icon: BookOpen, label: 'Trilha' },
  { to: '/biblioteca', icon: Library, label: 'Biblioteca' },
  { to: '/ranking', icon: BarChart2, label: 'Ranking' },
  { to: '/conquistas', icon: Trophy, label: 'Conquistas' },
  { to: '/configuracoes', icon: Settings, label: 'Configurações' },
]

export function Layout({ children }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { profile, logout } = useApp()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29183B] flex flex-col font-sans selection:bg-[#1EBF9A]/30">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b-2 border-[#29183B]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/trilha" className="hover:opacity-90 transition-opacity">
            <Logo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = pathname === item.to || (item.to === '/trilha' && pathname.startsWith('/licao/'))
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#29183B] text-white shadow-[2px_2px_0px_#29183B]'
                      : 'text-[#29183B] hover:bg-[#29183B]/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Desktop User Info & Logout */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-xl border-2 border-[#29183B] text-xs font-black text-[#29183B] shadow-[2px_2px_0px_#29183B]">
              <Flame className="w-4 h-4 text-[#1EBF9A]" />
              <span>{profile?.total_points || 0} pts</span>
            </div>
            <Link
              to="/configuracoes"
              className="w-9 h-9 rounded-xl bg-[#29183B] text-[#1EBF9A] border-2 border-[#29183B] flex items-center justify-center font-black text-sm hover:scale-105 transition-transform"
            >
              {profile?.full_name?.charAt(0).toUpperCase() || 'L'}
            </Link>
            <button
              onClick={handleLogout}
              className="p-2 rounded-xl text-[#7A7286] hover:text-[#29183B] hover:bg-[#29183B]/5 transition-colors cursor-pointer"
              title="Sair"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Top Header: Pontos + Avatar */}
          <div className="flex md:hidden items-center gap-2">
            <div className="flex items-center gap-1 px-2.5 py-1 bg-white rounded-xl border-2 border-[#29183B] text-[11px] font-black text-[#29183B] shadow-[2px_2px_0px_#29183B]">
              <Flame className="w-3.5 h-3.5 text-[#1EBF9A]" />
              <span>{profile?.total_points || 0} pts</span>
            </div>
            <Link
              to="/configuracoes"
              className="w-8 h-8 rounded-xl bg-[#29183B] text-[#1EBF9A] border-2 border-[#29183B] flex items-center justify-center font-black text-xs shadow-[2px_2px_0px_#29183B]"
            >
              {profile?.full_name?.charAt(0).toUpperCase() || 'L'}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 md:pb-12">
        {children}
      </main>

      {/* Mobile Bottom Navigation Bar (Fixo e Otimizado) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-[#29183B]/15 px-2 py-2 safe-area-pb">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = pathname === item.to || (item.to === '/trilha' && pathname.startsWith('/licao/'))
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
                  active
                    ? 'text-[#1EBF9A] font-black scale-105'
                    : 'text-[#7A7286] font-bold hover:text-[#29183B]'
                }`}
              >
                <div
                  className={`p-1 rounded-lg ${
                    active ? 'bg-[#29183B] text-[#1EBF9A]' : 'bg-transparent text-current'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] mt-0.5 tracking-tight">
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
