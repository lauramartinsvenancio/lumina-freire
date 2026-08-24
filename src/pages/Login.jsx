import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, ArrowLeft, Loader, Eye, EyeOff } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Logo } from '../components/Logo'

function extractDisplayName(email) {
  const handle = email.split('@')[0]
  // Remove trailing digits and clean
  const clean = handle.replace(/\d+$/, '')
  const parts = clean.split(/[._-]+/).filter(Boolean)
  if (parts.length === 0) return 'Estudante'
  return parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join(' ')
}

export default function Login() {
  const navigate = useNavigate()
  const { login, profile: existingProfile } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingGov, setLoadingGov] = useState(false)
  const [error, setError] = useState('')

  // Login via Email/Senha
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    if (email && password) {
      const savedProfile = localStorage.getItem('lumina_profile')
      let userProfile = savedProfile ? JSON.parse(savedProfile) : null

      const user = { id: 'user-1', email }
      const profile = {
        id: userProfile?.id || 'profile-1',
        full_name: userProfile?.full_name || extractDisplayName(email),
        email,
        total_points: userProfile?.total_points || 250,
        current_league: userProfile?.current_league || 'prata',
        grade_level: userProfile?.grade_level || '8ano',
        school_name: userProfile?.school_name || 'Escola Municipal',
        city: userProfile?.city || '',
        state: userProfile?.state || '',
        access_type: userProfile?.access_type || 'subscription',
      }
      login(user, profile)
      navigate('/trilha')
    } else {
      setError('Preencha email e senha corretamente.')
    }
    setLoading(false)
  }

  // Login rápido via Gov.br
  const handleGovLogin = async () => {
    setLoadingGov(true)
    await new Promise((r) => setTimeout(r, 800))

    const savedProfile = localStorage.getItem('lumina_profile')
    let userProfile = savedProfile ? JSON.parse(savedProfile) : null

    const user = { id: `user-gov-${Date.now()}`, email: 'aluno@escola.gov.br' }
    const profile = {
      id: userProfile?.id || `profile-gov-${Date.now()}`,
      full_name: userProfile?.full_name || 'Estudante da Rede Pública',
      email: 'aluno@escola.gov.br',
      total_points: userProfile?.total_points || 0,
      current_league: userProfile?.current_league || 'bronze',
      grade_level: userProfile?.grade_level || '8ano',
      school_name: userProfile?.school_name || 'Escola Municipal',
      city: userProfile?.city || '',
      state: userProfile?.state || '',
      access_type: 'gov',
    }
    login(user, profile)
    navigate('/trilha')
    setLoadingGov(false)
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29183B] flex flex-col items-center justify-center px-4 py-12 font-sans selection:bg-[#1EBF9A]/30">
      <div className="w-full max-w-md">
        {/* Logo e Título */}
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo />
          <h1 className="text-3xl sm:text-4xl font-black text-[#29183B] mt-6 mb-1 tracking-tight">
            Entrar na plataforma
          </h1>
          <p className="text-sm sm:text-base text-[#554C62] font-medium">
            Bem-vindo de volta!
          </p>
        </div>

        {/* Card Principal */}
        <div className="bg-white rounded-3xl border-3 border-[#29183B] p-7 sm:p-9 shadow-[8px_8px_0px_#29183B]">
          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-red-50 text-red-700 text-xs sm:text-sm font-bold border-2 border-red-200">
              {error}
            </div>
          )}

          {/* Botão Oficial Gov.br para Login Direto */}
          <button
            type="button"
            onClick={handleGovLogin}
            disabled={loadingGov}
            className="w-full py-3.5 px-5 bg-[#1351B4] hover:bg-[#0C326F] text-white font-extrabold rounded-2xl border-2 border-[#29183B] shadow-[3px_3px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 text-base"
          >
            {loadingGov ? (
              <Loader className="w-5 h-5 animate-spin" />
            ) : (
              <span>Entrar com gov.br</span>
            )}
          </button>

          {/* Divisor */}
          <div className="relative flex py-5 items-center">
            <div className="flex-grow border-t border-[#29183B]/10"></div>
            <span className="flex-shrink mx-4 text-xs font-bold text-[#7A7286]">ou com seu email</span>
            <div className="flex-grow border-t border-[#29183B]/10"></div>
          </div>

          {/* Formulário Email / Senha */}
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="text-xs sm:text-sm font-bold text-[#29183B] mb-1.5 block">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7286]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-medium text-[#29183B] placeholder:text-[#7A7286]/60 focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs sm:text-sm font-bold text-[#29183B] mb-1.5 block">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7286]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-3.5 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-medium text-[#29183B] placeholder:text-[#7A7286]/60 focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7A7286] hover:text-[#29183B] p-1"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-xs font-bold text-[#1EBF9A] hover:underline"
              >
                Esqueceu a senha?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#29183B] text-white font-black text-base rounded-2xl border-2 border-[#29183B] shadow-[4px_4px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? <Loader className="w-5 h-5 animate-spin" /> : null}
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        </div>

        {/* Links do Rodapé */}
        <p className="text-center text-xs sm:text-sm text-[#7A7286] mt-6">
          Não tem conta?{' '}
          <Link to="/register" className="font-bold text-[#1EBF9A] hover:underline">
            Criar conta
          </Link>
        </p>

        <div className="flex justify-center mt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#29183B] hover:text-[#1EBF9A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  )
}
