import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Mail, Lock, ArrowLeft, Loader, Eye, EyeOff,
  Users, GraduationCap, ShieldCheck, CreditCard, Sparkles,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Logo } from '../components/Logo'

function extractDisplayName(email) {
  const handle = email.split('@')[0]
  const clean = handle.replace(/\d+$/, '')
  const parts = clean.split(/[._-]+/).filter(Boolean)
  if (parts.length === 0) return 'Estudante'
  return parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join(' ')
}

export default function Login() {
  const navigate = useNavigate()
  const { login } = useApp()

  // 'student' | 'guardian'
  const [role, setRole] = useState('student')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingGov, setLoadingGov] = useState(false)
  const [error, setError] = useState('')

  // Login via Email/Senha (Aluno ou Responsável)
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))

    if (email && password) {
      const savedProfile = localStorage.getItem('lumina_profile')
      let userProfile = savedProfile ? JSON.parse(savedProfile) : null

      if (role === 'guardian') {
        // Login de Responsável
        const user = { id: `user-guardian-${Date.now()}`, email, role: 'guardian' }
        const profile = {
          id: `profile-guardian-${Date.now()}`,
          full_name: extractDisplayName(email) || 'Responsável Legal',
          email,
          role: 'guardian',
          student_name: userProfile?.full_name || 'Laura Martins',
          grade_level: userProfile?.grade_level || '8ano',
          school_name: userProfile?.school_name || 'ETEC José Miguel Soares',
          total_points: userProfile?.total_points || 300,
          current_league: userProfile?.current_league || 'prata',
          access_type: userProfile?.access_type || 'gov',
        }
        login(user, profile)
        navigate('/responsavel')
      } else {
        // Login de Aluno
        const user = { id: 'user-1', email, role: 'student' }
        const profile = {
          id: userProfile?.id || 'profile-1',
          full_name: userProfile?.full_name || extractDisplayName(email),
          email,
          guardian_email: userProfile?.guardian_email || 'responsavel.laura@email.com',
          role: 'student',
          total_points: userProfile?.total_points || 300,
          current_league: userProfile?.current_league || 'prata',
          grade_level: userProfile?.grade_level || '8ano',
          school_name: userProfile?.school_name || 'ETEC José Miguel Soares',
          city: userProfile?.city || 'São Paulo',
          state: userProfile?.state || 'SP',
          access_type: userProfile?.access_type || 'gov',
        }
        login(user, profile)
        navigate('/trilha')
      }
    } else {
      setError('Preencha email e senha corretamente.')
    }
    setLoading(false)
  }

  // Login rápido via Gov.br (Aluno)
  const handleGovLogin = async () => {
    setLoadingGov(true)
    await new Promise((r) => setTimeout(r, 800))

    const savedProfile = localStorage.getItem('lumina_profile')
    let userProfile = savedProfile ? JSON.parse(savedProfile) : null

    const user = { id: `user-gov-${Date.now()}`, email: 'aluno@escola.gov.br', role: 'student' }
    const profile = {
      id: userProfile?.id || `profile-gov-${Date.now()}`,
      full_name: userProfile?.full_name || 'Laura Martins',
      email: 'aluno@escola.gov.br',
      guardian_email: userProfile?.guardian_email || 'responsavel.laura@email.com',
      role: 'student',
      total_points: userProfile?.total_points || 300,
      current_league: userProfile?.current_league || 'prata',
      grade_level: userProfile?.grade_level || '8ano',
      school_name: userProfile?.school_name || 'ETEC José Miguel Soares',
      city: 'São Paulo',
      state: 'SP',
      access_type: 'gov',
    }
    login(user, profile)
    navigate('/trilha')
    setLoadingGov(false)
  }

  // Login direto como Responsável de Teste
  const handleGuardianQuickLogin = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    const user = { id: 'user-guardian-test', email: 'responsavel.laura@email.com', role: 'guardian' }
    const profile = {
      id: 'profile-guardian-test',
      full_name: 'Carlos Martins (Responsável)',
      email: 'responsavel.laura@email.com',
      role: 'guardian',
      student_name: 'Laura Martins',
      grade_level: '8ano',
      school_name: 'ETEC José Miguel Soares',
      total_points: 300,
      current_league: 'prata',
      access_type: 'gov',
    }
    login(user, profile)
    navigate('/responsavel')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29183B] flex flex-col items-center justify-center px-4 py-10 font-sans selection:bg-[#1EBF9A]/30">
      <div className="w-full max-w-md">
        {/* Logo e Título */}
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo />
          <h1 className="text-2xl sm:text-4xl font-black text-[#29183B] mt-5 mb-1 tracking-tight">
            Entrar na plataforma
          </h1>
          <p className="text-xs sm:text-sm text-[#554C62] font-medium">
            Escolha seu tipo de perfil para continuar:
          </p>
        </div>

        {/* SELETOR DE PERFIL: ALUNO vs RESPONSÁVEL */}
        <div className="grid grid-cols-2 gap-2.5 p-1.5 bg-white rounded-2xl border-3 border-[#29183B] shadow-[4px_4px_0px_#29183B] mb-5">
          <button
            type="button"
            onClick={() => {
              setRole('student')
              setError('')
            }}
            className={`py-2.5 px-3 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              role === 'student'
                ? 'bg-[#29183B] text-white shadow-[2px_2px_0px_#1EBF9A]'
                : 'text-[#554C62] hover:bg-[#FAF8F5]'
            }`}
          >
            <GraduationCap className={`w-4 h-4 ${role === 'student' ? 'text-[#1EBF9A]' : 'text-[#554C62]'}`} />
            <span>Sou Aluno(a)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRole('guardian')
              setError('')
            }}
            className={`py-2.5 px-3 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              role === 'guardian'
                ? 'bg-[#29183B] text-white shadow-[2px_2px_0px_#1EBF9A]'
                : 'text-[#554C62] hover:bg-[#FAF8F5]'
            }`}
          >
            <Users className={`w-4 h-4 ${role === 'guardian' ? 'text-[#1EBF9A]' : 'text-[#554C62]'}`} />
            <span>Sou Responsável</span>
          </button>
        </div>

        {/* Card Principal */}
        <div className="bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[6px_6px_0px_#29183B]">
          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-red-50 text-red-700 text-xs sm:text-sm font-bold border-2 border-red-200">
              {error}
            </div>
          )}

          {/* FLUXO DO ALUNO */}
          {role === 'student' && (
            <>
              {/* Botão Oficial Gov.br para Alunos */}
              <button
                type="button"
                onClick={handleGovLogin}
                disabled={loadingGov}
                className="w-full py-3.5 px-5 bg-[#1351B4] hover:bg-[#0C326F] text-white font-extrabold rounded-2xl border-2 border-[#29183B] shadow-[3px_3px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
              >
                {loadingGov ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  <span>Entrar com gov.br (Rede Pública)</span>
                )}
              </button>

              {/* Divisor */}
              <div className="relative flex py-5 items-center">
                <div className="flex-grow border-t-2 border-[#29183B]/10"></div>
                <span className="flex-shrink mx-4 text-xs font-black uppercase text-[#7A7286] tracking-wider">
                  ou com e-mail
                </span>
                <div className="flex-grow border-t-2 border-[#29183B]/10"></div>
              </div>
            </>
          )}

          {/* FLUXO DO RESPONSÁVEL: Mensagem de Apoio */}
          {role === 'guardian' && (
            <div className="mb-5 p-3.5 rounded-2xl bg-[#E8F9F5] border-2 border-[#1EBF9A] text-xs text-[#29183B] font-medium leading-relaxed">
              <div className="font-bold flex items-center gap-1.5 mb-1 text-[#29183B]">
                <ShieldCheck className="w-4 h-4 text-[#1EBF9A]" />
                Área da Família
              </div>
              Acesse para gerenciar assinaturas, ver relatórios de desempenho e acompanhar a evolução escolar do seu filho.
            </div>
          )}

          {/* Formulário de Email e Senha */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase text-[#29183B] mb-1 tracking-wider">
                {role === 'guardian' ? 'E-mail do Responsável' : 'E-mail do Estudante'}
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A7286]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={role === 'guardian' ? 'responsavel@email.com' : 'seuemail@exemplo.com'}
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-[#29183B] placeholder-[#7A7286] text-sm font-semibold focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#1EBF9A] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-[#29183B] mb-1 tracking-wider">
                Senha de Acesso
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A7286]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Sua senha secreta"
                  required
                  className="w-full pl-12 pr-12 py-3.5 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-[#29183B] placeholder-[#7A7286] text-sm font-semibold focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#1EBF9A] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7A7286] hover:text-[#29183B] transition-colors"
                >
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#29183B] text-white font-black text-sm sm:text-base rounded-2xl border-2 border-[#29183B] shadow-[4px_4px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {loading ? (
                <Loader className="w-5 h-5 animate-spin" />
              ) : (
                <span>{role === 'guardian' ? 'Entrar como Responsável' : 'Entrar na Plataforma'}</span>
              )}
            </button>

            {/* Demonstração Rápida como Responsável */}
            {role === 'guardian' && (
              <button
                type="button"
                onClick={handleGuardianQuickLogin}
                className="w-full py-2.5 px-4 bg-[#FAF8F5] text-[#29183B] font-bold text-xs rounded-xl border border-[#29183B]/20 hover:bg-[#29183B] hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5 mt-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#1EBF9A]" />
                <span>Entrar como Responsável de Teste</span>
              </button>
            )}
          </form>

          {/* Link para Cadastro */}
          <div className="mt-6 pt-5 border-t-2 border-[#29183B]/10 text-center">
            <p className="text-xs sm:text-sm text-[#554C62] font-semibold">
              Ainda não tem conta?{' '}
              <Link
                to="/register"
                className="font-black text-[#29183B] hover:text-[#1EBF9A] underline decoration-2 transition-colors"
              >
                Cadastre-se agora
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
