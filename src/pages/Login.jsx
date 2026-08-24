import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Mail, Lock, ArrowLeft, Loader, Eye, EyeOff,
  Users, GraduationCap, ShieldCheck, CreditCard, Sparkles,
  CheckCircle2, X, KeyRound, ArrowRight, Check,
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

  // ESTADOS DA SIMULAÇÃO DE "ESQUECEU A SENHA"
  const [forgotOpen, setForgotOpen] = useState(false)
  const [forgotStep, setForgotStep] = useState(1) // 1: Email, 2: Codigo, 3: Nova Senha, 4: Sucesso
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotCode, setForgotCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [forgotLoading, setForgotLoading] = useState(false)
  const [forgotError, setForgotError] = useState('')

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

  // FUNÇÕES DA SIMULAÇÃO DE REDEFINIÇÃO DE SENHA
  const handleSendForgotCode = async (e) => {
    e.preventDefault()
    if (!forgotEmail) {
      setForgotError('Por favor, informe seu e-mail cadastrado.')
      return
    }
    setForgotError('')
    setForgotLoading(true)
    await new Promise((r) => setTimeout(r, 700))
    setForgotLoading(false)
    setForgotStep(2)
  }

  const handleVerifyForgotCode = async (e) => {
    e.preventDefault()
    if (!forgotCode || forgotCode.trim().length < 6) {
      setForgotError('O código de recuperação deve ter 6 dígitos.')
      return
    }
    setForgotError('')
    setForgotLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    setForgotLoading(false)
    setForgotStep(3)
  }

  const handleSaveNewPassword = async (e) => {
    e.preventDefault()
    if (!newPassword || newPassword.length < 6) {
      setForgotError('A nova senha deve ter no mínimo 6 caracteres.')
      return
    }
    if (newPassword !== confirmPassword) {
      setForgotError('As senhas não coincidem.')
      return
    }
    setForgotError('')
    setForgotLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setForgotLoading(false)
    setForgotStep(4)
  }

  const closeForgotModal = () => {
    setForgotOpen(false)
    setForgotStep(1)
    setForgotCode('')
    setNewPassword('')
    setConfirmPassword('')
    setForgotError('')
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29183B] flex flex-col items-center justify-center px-4 py-10 font-sans selection:bg-[#1EBF9A]/30 relative">
      <div className="w-full max-w-md">
        {/* Barra Superior: Voltar para o Início */}
        <div className="mb-4 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border-2 border-[#29183B] text-xs font-black text-[#29183B] hover:bg-[#29183B] hover:text-white shadow-[2px_2px_0px_#29183B] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para o início</span>
          </Link>
        </div>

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
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-black uppercase text-[#29183B] tracking-wider">
                  Senha de Acesso
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(email)
                    setForgotOpen(true)
                    setForgotStep(1)
                  }}
                  className="text-xs font-bold text-[#1EBF9A] hover:underline cursor-pointer"
                >
                  Esqueceu a senha?
                </button>
              </div>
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

      {/* MODAL DE REDEFINIÇÃO DE SENHA (SIMULAÇÃO COMPLETA) */}
      {forgotOpen && (
        <div className="fixed inset-0 z-50 bg-[#29183B]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-3 border-[#29183B] max-w-md w-full p-6 sm:p-8 shadow-[8px_8px_0px_#1EBF9A] relative animate-in fade-in zoom-in duration-200">
            {/* Botão Fechar */}
            <button
              type="button"
              onClick={closeForgotModal}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#FAF8F5] border-2 border-[#29183B] flex items-center justify-center text-[#29183B] hover:bg-[#29183B] hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* ETAPA 1: SOLICITAR E-MAIL */}
            {forgotStep === 1 && (
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#E8F9F5] border-2 border-[#1EBF9A] text-[#1EBF9A] flex items-center justify-center mb-4 shadow-[2px_2px_0px_#1EBF9A]">
                  <KeyRound className="w-6 h-6 text-[#1EBF9A]" />
                </div>
                <span className="text-[10px] font-black uppercase text-[#1EBF9A] tracking-wider block">
                  Passo 1 de 3 · Simulação
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#29183B] mt-0.5 mb-2">
                  Redefinir sua Senha
                </h2>
                <p className="text-xs sm:text-sm text-[#554C62] leading-relaxed mb-5 font-medium">
                  Digite seu e-mail cadastrado (aluno ou responsável) para receber o código de verificação:
                </p>

                {forgotError && (
                  <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                    {forgotError}
                  </div>
                )}

                <form onSubmit={handleSendForgotCode} className="space-y-4">
                  <div>
                    <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                      E-mail Cadastrado
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7286]" />
                      <input
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="seuemail@exemplo.com"
                        required
                        className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-full py-3.5 bg-[#29183B] text-white font-black text-sm rounded-xl border-2 border-[#29183B] shadow-[3px_3px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {forgotLoading ? <Loader className="w-5 h-5 animate-spin" /> : <span>Enviar Código de 6 Dígitos</span>}
                  </button>
                </form>
              </div>
            )}

            {/* ETAPA 2: DIGITAR CÓDIGO */}
            {forgotStep === 2 && (
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#E8F9F5] border-2 border-[#1EBF9A] text-[#1EBF9A] flex items-center justify-center mb-4 shadow-[2px_2px_0px_#1EBF9A]">
                  <Mail className="w-6 h-6 text-[#1EBF9A]" />
                </div>
                <span className="text-[10px] font-black uppercase text-[#1EBF9A] tracking-wider block">
                  Passo 2 de 3 · Simulação
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#29183B] mt-0.5 mb-2">
                  Digite o Código
                </h2>
                <p className="text-xs sm:text-sm text-[#554C62] leading-relaxed mb-4 font-medium">
                  Enviamos um código de segurança para <strong>{forgotEmail}</strong>.
                </p>

                {/* Banner com o código de teste para facilitar a simulação */}
                <div className="p-3 rounded-xl bg-[#E8F9F5] border border-[#1EBF9A] mb-4 flex items-center justify-between">
                  <div className="text-xs text-[#29183B] font-medium">
                    Código de simulação: <strong>123456</strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForgotCode('123456')}
                    className="text-[11px] font-black text-[#1EBF9A] bg-[#29183B] px-2.5 py-1 rounded-lg cursor-pointer hover:bg-[#29183B]/90"
                  >
                    Usar 123456
                  </button>
                </div>

                {forgotError && (
                  <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                    {forgotError}
                  </div>
                )}

                <form onSubmit={handleVerifyForgotCode} className="space-y-4">
                  <div>
                    <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                      Código de 6 Dígitos
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={forgotCode}
                      onChange={(e) => setForgotCode(e.target.value)}
                      placeholder="123456"
                      required
                      className="w-full text-center tracking-[0.4em] text-xl font-black py-3 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] focus:outline-none focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-full py-3.5 bg-[#29183B] text-white font-black text-sm rounded-xl border-2 border-[#29183B] shadow-[3px_3px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {forgotLoading ? <Loader className="w-5 h-5 animate-spin" /> : <span>Validar Código</span>}
                  </button>
                </form>
              </div>
            )}

            {/* ETAPA 3: NOVA SENHA */}
            {forgotStep === 3 && (
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#E8F9F5] border-2 border-[#1EBF9A] text-[#1EBF9A] flex items-center justify-center mb-4 shadow-[2px_2px_0px_#1EBF9A]">
                  <Lock className="w-6 h-6 text-[#1EBF9A]" />
                </div>
                <span className="text-[10px] font-black uppercase text-[#1EBF9A] tracking-wider block">
                  Passo 3 de 3 · Criar Nova Senha
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#29183B] mt-0.5 mb-2">
                  Cadastrar Nova Senha
                </h2>
                <p className="text-xs sm:text-sm text-[#554C62] leading-relaxed mb-4 font-medium">
                  Crie uma nova senha de no mínimo 6 caracteres:
                </p>

                {forgotError && (
                  <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                    {forgotError}
                  </div>
                )}

                <form onSubmit={handleSaveNewPassword} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                      Nova Senha *
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                      Confirmar Nova Senha *
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repita a nova senha"
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-full mt-2 py-3.5 bg-[#1EBF9A] text-[#29183B] font-black text-sm rounded-xl border-2 border-[#29183B] shadow-[3px_3px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {forgotLoading ? <Loader className="w-5 h-5 animate-spin" /> : <span>Salvar Nova Senha</span>}
                  </button>
                </form>
              </div>
            )}

            {/* ETAPA 4: SUCESSO */}
            {forgotStep === 4 && (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-3xl bg-[#E8F9F5] border-3 border-[#1EBF9A] text-[#1EBF9A] flex items-center justify-center mx-auto mb-4 shadow-[4px_4px_0px_#1EBF9A]">
                  <CheckCircle2 className="w-8 h-8 text-[#1EBF9A]" />
                </div>
                <h2 className="text-2xl font-black text-[#29183B] mb-2">
                  Senha Redefinida!
                </h2>
                <p className="text-xs sm:text-sm text-[#554C62] leading-relaxed mb-6 font-medium">
                  Sua senha foi alterada com sucesso. Você já pode fazer login na plataforma.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setEmail(forgotEmail)
                    setPassword(newPassword)
                    closeForgotModal()
                  }}
                  className="w-full py-3.5 bg-[#29183B] text-white font-black text-sm rounded-xl border-2 border-[#29183B] shadow-[3px_3px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                >
                  Entrar com a Nova Senha
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
