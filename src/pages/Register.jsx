import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Mail, Lock, ArrowLeft, Loader, User, GraduationCap,
  CreditCard, ShieldCheck, ArrowRight, CheckCircle2,
  Users, Check, School, Sparkles, AlertCircle,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Logo } from '../components/Logo'

const grades = [
  { value: '6ano', label: '6º Ano' },
  { value: '7ano', label: '7º Ano' },
  { value: '8ano', label: '8º Ano' },
  { value: '9ano', label: '9º Ano' },
]

export default function Register() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const initialAccess = params.get('access')

  // 'student' | 'guardian'
  const [userRole, setUserRole] = useState('student')

  // 'choice' | 'gov' | 'subscription'
  const [accessMode, setAccessMode] = useState(initialAccess || null)
  const { login } = useApp()

  // Form states do Aluno
  const [studentName, setStudentName] = useState('')
  const [studentEmail, setStudentEmail] = useState('')
  const [guardianEmail, setGuardianEmail] = useState('')
  const [password, setPassword] = useState('')
  const [grade, setGrade] = useState('8ano')
  const [school, setSchool] = useState('ETEC José Miguel Soares')
  const [planType, setPlanType] = useState('anual')

  // Form states do Responsável
  const [guardianName, setGuardianName] = useState('')
  const [guardianAccountEmail, setGuardianAccountEmail] = useState('')
  const [guardianPassword, setGuardianPassword] = useState('')
  const [childName, setChildName] = useState('')
  const [childGrade, setChildGrade] = useState('8ano')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const acc = params.get('access')
    if (acc === 'gov' || acc === 'subscription') {
      setAccessMode(acc)
    } else {
      setAccessMode(null)
    }
  }, [params])

  // Cadastro de Aluno via Gov.br (com e-mail do responsável obrigatório)
  const handleGovSubmit = async (e) => {
    e.preventDefault()
    if (!guardianEmail) {
      setError('Por favor, informe o e-mail do responsável (pai, mãe ou tutor).')
      return
    }
    setError('')
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))

    const name = studentName || 'Laura Martins'
    const email = studentEmail || 'laura@escola.gov.br'

    const user = { id: `user-gov-${Date.now()}`, email, role: 'student' }
    const profile = {
      id: `profile-gov-${Date.now()}`,
      full_name: name,
      email,
      guardian_email: guardianEmail,
      role: 'student',
      total_points: 300,
      current_league: 'prata',
      grade_level: grade,
      school_name: school || 'ETEC José Miguel Soares',
      city: 'São Paulo',
      state: 'SP',
      access_type: 'gov',
    }
    login(user, profile)
    navigate('/trilha')
    setLoading(false)
  }

  // Cadastro de Aluno com Plano Pago (com e-mail do responsável financeiro obrigatório)
  const handleSubscriptionSubmit = async (e) => {
    e.preventDefault()
    if (!guardianEmail) {
      setError('Por favor, informe o e-mail do responsável que realizará o pagamento.')
      return
    }
    setError('')
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))

    const user = { id: `user-${Date.now()}`, email: studentEmail, role: 'student' }
    const profile = {
      id: `profile-${Date.now()}`,
      full_name: studentName,
      email: studentEmail,
      guardian_email: guardianEmail,
      role: 'student',
      total_points: 300,
      current_league: 'prata',
      grade_level: grade,
      school_name: school || 'Não informada',
      city: 'São Paulo',
      state: 'SP',
      access_type: 'subscription',
      subscription_plan: planType,
    }
    login(user, profile)
    navigate('/trilha')
    setLoading(false)
  }

  // Cadastro de Responsável
  const handleGuardianRegister = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))

    const user = { id: `user-guardian-${Date.now()}`, email: guardianAccountEmail, role: 'guardian' }
    const profile = {
      id: `profile-guardian-${Date.now()}`,
      full_name: guardianName || 'Responsável Legal',
      email: guardianAccountEmail,
      role: 'guardian',
      student_name: childName || 'Laura Martins',
      grade_level: childGrade,
      school_name: school || 'ETEC José Miguel Soares',
      total_points: 300,
      current_league: 'prata',
      access_type: 'gov',
    }
    login(user, profile)
    navigate('/responsavel')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29183B] flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12 font-sans selection:bg-[#1EBF9A]/30">
      <div className="w-full max-w-md sm:max-w-xl">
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

        {/* Header com Logo */}
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo />
        </div>

        {/* SELETOR DE PAPEL: ALUNO OU RESPONSÁVEL */}
        {!accessMode && (
          <div className="grid grid-cols-2 gap-2.5 p-1.5 bg-white rounded-2xl border-3 border-[#29183B] shadow-[4px_4px_0px_#29183B] mb-6">
            <button
              type="button"
              onClick={() => {
                setUserRole('student')
                setError('')
              }}
              className={`py-2.5 px-3 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                userRole === 'student'
                  ? 'bg-[#29183B] text-white shadow-[2px_2px_0px_#1EBF9A]'
                  : 'text-[#554C62] hover:bg-[#FAF8F5]'
              }`}
            >
              <GraduationCap className={`w-4 h-4 ${userRole === 'student' ? 'text-[#1EBF9A]' : 'text-[#554C62]'}`} />
              <span>Cadastro de Aluno</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setUserRole('guardian')
                setError('')
              }}
              className={`py-2.5 px-3 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                userRole === 'guardian'
                  ? 'bg-[#29183B] text-white shadow-[2px_2px_0px_#1EBF9A]'
                  : 'text-[#554C62] hover:bg-[#FAF8F5]'
              }`}
            >
              <Users className={`w-4 h-4 ${userRole === 'guardian' ? 'text-[#1EBF9A]' : 'text-[#554C62]'}`} />
              <span>Sou Responsável (Família)</span>
            </button>
          </div>
        )}

        {/* TELA DE ESCOLHA PARA ALUNOS */}
        {!accessMode && userRole === 'student' && (
          <div>
            <div className="text-center mb-6">
              <h1 className="text-2xl sm:text-3xl font-black text-[#29183B] mb-1 tracking-tight">
                Como você vai estudar?
              </h1>
              <p className="text-[#554C62] text-xs sm:text-sm font-medium">
                Selecione o seu tipo de acesso para o Fundamental II (6º ao 9º Ano):
              </p>
            </div>

            <div className="space-y-4">
              {/* Opção 1: Gov.br */}
              <button
                type="button"
                onClick={() => {
                  setAccessMode('gov')
                  setParams({ access: 'gov' })
                }}
                className="w-full text-left bg-white rounded-3xl border-3 border-[#29183B] p-5 sm:p-6 shadow-[5px_5px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 transition-all group flex flex-col justify-between cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-14 h-11 rounded-2xl bg-white border-2 border-[#29183B] flex items-center justify-center p-1.5 shadow-[2px_2px_0px_#29183B] flex-shrink-0">
                      <img src="/govbr.png" alt="gov.br" className="w-full h-full object-contain" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-lg font-black text-[#29183B] group-hover:text-[#1EBF9A] transition-colors leading-tight">
                        Acesso Gratuito Gov.br
                      </h2>
                      <p className="text-xs font-bold text-[#7A7286] mt-0.5">
                        Estudantes da rede pública
                      </p>
                    </div>
                  </div>
                  <span className="bg-[#1EBF9A] text-[#29183B] text-xs font-black px-2.5 py-1 rounded-full border border-[#29183B] flex-shrink-0">
                    100% Grátis
                  </span>
                </div>

                <p className="text-xs text-[#554C62] leading-relaxed mb-3 font-medium">
                  Acesso com autenticação da rede pública. Requer confirmação do e-mail do responsável.
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[#29183B]/10 text-xs font-black text-[#29183B]">
                  <span>Preencher dados e validar Gov.br</span>
                  <ArrowRight className="w-4 h-4 text-[#1EBF9A] group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              {/* Opção 2: Assinatura Paga */}
              <button
                type="button"
                onClick={() => {
                  setAccessMode('subscription')
                  setParams({ access: 'subscription' })
                }}
                className="w-full text-left bg-white rounded-3xl border-3 border-[#29183B] p-5 sm:p-6 shadow-[5px_5px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all group flex flex-col justify-between cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-14 h-11 rounded-2xl bg-[#29183B] text-white border-2 border-[#29183B] flex items-center justify-center shadow-[2px_2px_0px_#1EBF9A] flex-shrink-0">
                      <CreditCard className="w-5 h-5 text-[#1EBF9A]" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-lg font-black text-[#29183B] group-hover:text-[#1EBF9A] transition-colors leading-tight">
                        Plano Pago Lumina
                      </h2>
                      <p className="text-xs font-bold text-[#7A7286] mt-0.5">
                        Assinatura contratada pelos responsáveis
                      </p>
                    </div>
                  </div>
                  <span className="bg-[#FAF8F5] text-[#29183B] text-xs font-black px-2.5 py-1 rounded-full border border-[#29183B] flex-shrink-0">
                    A partir de R$ 19,90
                  </span>
                </div>

                <p className="text-xs text-[#554C62] leading-relaxed mb-3 font-medium">
                  Acesso completo e direto com relatórios pedagógicos para a família.
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[#29183B]/10 text-xs font-black text-[#29183B]">
                  <span>Cadastrar e contratar plano</span>
                  <ArrowRight className="w-4 h-4 text-[#1EBF9A] group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </div>
          </div>
        )}

        {/* TELA DE CADASTRO DO RESPONSÁVEL */}
        {!accessMode && userRole === 'guardian' && (
          <div className="bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[6px_6px_0px_#29183B]">
            <div className="mb-5 text-left">
              <span className="text-xs font-black text-[#1EBF9A] uppercase tracking-wider block">
                Conta de Responsável Legal
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#29183B] mt-0.5">
                Acompanhe o aprendizado do seu filho
              </h2>
              <p className="text-xs text-[#554C62] mt-1 font-medium">
                Os responsáveis gerenciam assinaturas e recebem relatórios detalhados de evolução escolar.
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleGuardianRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                  Nome Completo do Responsável (Pai, Mãe ou Tutor) *
                </label>
                <input
                  type="text"
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  placeholder="Ex: Carlos Martins Venancio"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#1EBF9A]"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                  E-mail do Responsável *
                </label>
                <input
                  type="email"
                  value={guardianAccountEmail}
                  onChange={(e) => setGuardianAccountEmail(e.target.value)}
                  placeholder="responsavel@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#1EBF9A]"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                  Senha do Responsável *
                </label>
                <input
                  type="password"
                  value={guardianPassword}
                  onChange={(e) => setGuardianPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#1EBF9A]"
                />
              </div>

              <div className="border-t-2 border-[#29183B]/10 pt-3">
                <span className="text-[11px] font-black uppercase text-[#1EBF9A] tracking-wider block mb-2">
                  Dados do Estudante (Filho/a)
                </span>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#29183B] mb-1">
                      Nome do Estudante *
                    </label>
                    <input
                      type="text"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      placeholder="Ex: Laura Martins"
                      required
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs font-semibold focus:outline-none focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#29183B] mb-1">
                      Ano Escolar *
                    </label>
                    <select
                      value={childGrade}
                      onChange={(e) => setChildGrade(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs font-bold focus:outline-none"
                    >
                      {grades.map((g) => (
                        <option key={g.value} value={g.value}>{g.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 py-3.5 bg-[#29183B] text-white font-black text-sm rounded-xl border-2 border-[#29183B] shadow-[3px_3px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? <Loader className="w-5 h-5 animate-spin" /> : <span>Concluir Cadastro de Responsável</span>}
              </button>
            </form>
          </div>
        )}

        {/* FLUXO ALUNO COM GOV.BR: COM E-MAIL DO RESPONSÁVEL OBRIGATÓRIO */}
        {accessMode === 'gov' && (
          <div className="bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[6px_6px_0px_#29183B]">
            <div className="flex items-center justify-between mb-5">
              <button
                type="button"
                onClick={() => {
                  setAccessMode(null)
                  setParams({})
                }}
                className="inline-flex items-center gap-1 text-xs font-black text-[#29183B] hover:text-[#1EBF9A]"
              >
                <ArrowLeft className="w-4 h-4" /> Voltar
              </button>
              <span className="text-[10px] font-black uppercase bg-[#E8F9F5] text-[#1EBF9A] px-2.5 py-1 rounded-full border border-[#1EBF9A]/30">
                Rede Pública 100% Grátis
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-[#29183B] mb-1">
              Cadastro com Gov.br
            </h2>
            <p className="text-xs text-[#554C62] mb-5 font-medium">
              Informe os dados do aluno e o e-mail do responsável legal para autorização:
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleGovSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                  Nome do Estudante
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Ex: Laura Martins"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                  E-mail Institucional ou Pessoal do Estudante
                </label>
                <input
                  type="email"
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  placeholder="laura@escola.gov.br"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white"
                />
              </div>

              {/* CAMPO OBRIGATÓRIO: E-MAIL DO RESPONSÁVEL */}
              <div className="p-3.5 rounded-2xl bg-[#E8F9F5] border-2 border-[#1EBF9A]">
                <label className="block text-xs font-black uppercase text-[#29183B] mb-1 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#1EBF9A]" />
                  <span>E-mail do Responsável (Pai, Mãe ou Tutor) *</span>
                </label>
                <input
                  type="email"
                  value={guardianEmail}
                  onChange={(e) => setGuardianEmail(e.target.value)}
                  placeholder="responsavel@email.com"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#29183B] bg-white text-sm font-bold focus:outline-none focus:shadow-[2px_2px_0px_#29183B]"
                />
                <p className="text-[11px] text-[#29183B] mt-1 font-medium">
                  O responsável receberá os relatórios de estudo e a confirmação de acesso.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#29183B] mb-1">
                    Ano Escolar
                  </label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs font-bold"
                  >
                    {grades.map((g) => (
                      <option key={g.value} value={g.value}>{g.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29183B] mb-1">
                    Escola
                  </label>
                  <input
                    type="text"
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    placeholder="ETEC José Miguel Soares"
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs font-semibold"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 py-3.5 bg-[#1351B4] hover:bg-[#0C326F] text-white font-black text-sm rounded-xl border-2 border-[#29183B] shadow-[3px_3px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? <Loader className="w-5 h-5 animate-spin" /> : <span>Validar com gov.br e Entrar</span>}
              </button>
            </form>
          </div>
        )}

        {/* FLUXO ALUNO COM PLANO PAGO: COM E-MAIL DO RESPONSÁVEL FINANCEIRO */}
        {accessMode === 'subscription' && (
          <div className="bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[6px_6px_0px_#29183B]">
            <div className="flex items-center justify-between mb-5">
              <button
                type="button"
                onClick={() => {
                  setAccessMode(null)
                  setParams({})
                }}
                className="inline-flex items-center gap-1 text-xs font-black text-[#29183B] hover:text-[#1EBF9A]"
              >
                <ArrowLeft className="w-4 h-4" /> Voltar
              </button>
              <span className="text-[10px] font-black uppercase bg-amber-100 text-[#29183B] px-2.5 py-1 rounded-full border border-[#29183B]">
                Plano de Assinatura
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-[#29183B] mb-1">
              Assinatura Lumina Freire
            </h2>
            <p className="text-xs text-[#554C62] mb-4 font-medium">
              Contratação realizada pelo responsável com acesso imediato:
            </p>

            {/* Seletor de Plano */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div
                onClick={() => setPlanType('anual')}
                className={`p-3 rounded-2xl border-2 cursor-pointer transition-all ${
                  planType === 'anual'
                    ? 'border-[#29183B] bg-[#29183B] text-white shadow-[3px_3px_0px_#1EBF9A]'
                    : 'border-[#29183B]/20 bg-[#FAF8F5] text-[#29183B]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-black uppercase">Plano Anual</span>
                  <span className="text-[9px] font-black bg-[#1EBF9A] text-[#29183B] px-1.5 py-0.2 rounded">
                    -33%
                  </span>
                </div>
                <div className="text-lg font-black">R$ 19,90<span className="text-xs font-normal">/mês</span></div>
              </div>

              <div
                onClick={() => setPlanType('mensal')}
                className={`p-3 rounded-2xl border-2 cursor-pointer transition-all ${
                  planType === 'mensal'
                    ? 'border-[#29183B] bg-[#29183B] text-white shadow-[3px_3px_0px_#1EBF9A]'
                    : 'border-[#29183B]/20 bg-[#FAF8F5] text-[#29183B]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-black uppercase">Plano Mensal</span>
                </div>
                <div className="text-lg font-black">R$ 29,90<span className="text-xs font-normal">/mês</span></div>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubscriptionSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                  Nome do Estudante *
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Ex: Laura Martins"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-[#29183B] mb-1">
                  E-mail do Estudante *
                </label>
                <input
                  type="email"
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  placeholder="aluno@email.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-semibold focus:outline-none focus:bg-white"
                />
              </div>

              {/* CAMPO OBRIGATÓRIO: E-MAIL DO RESPONSÁVEL FINANCEIRO */}
              <div className="p-3.5 rounded-2xl bg-[#E8F9F5] border-2 border-[#1EBF9A]">
                <label className="block text-xs font-black uppercase text-[#29183B] mb-1 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-[#1EBF9A]" />
                  <span>E-mail do Responsável Financeiro (Pai/Mãe) *</span>
                </label>
                <input
                  type="email"
                  value={guardianEmail}
                  onChange={(e) => setGuardianEmail(e.target.value)}
                  placeholder="responsavel.financeiro@email.com"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#29183B] bg-white text-sm font-bold focus:outline-none focus:shadow-[2px_2px_0px_#29183B]"
                />
                <p className="text-[11px] text-[#29183B] mt-1 font-medium">
                  O recibo de pagamento e a gestão da assinatura serão vinculados a este e-mail.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#29183B] mb-1">
                    Ano Escolar
                  </label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs font-bold"
                  >
                    {grades.map((g) => (
                      <option key={g.value} value={g.value}>{g.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29183B] mb-1">
                    Senha de Acesso
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    required
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs font-semibold"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 py-3.5 bg-[#1EBF9A] text-[#29183B] font-black text-sm rounded-xl border-2 border-[#29183B] shadow-[3px_3px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? <Loader className="w-5 h-5 animate-spin" /> : <span>Confirmar Assinatura e Começar</span>}
              </button>
            </form>
          </div>
        )}

        {/* Link para Login */}
        <div className="mt-6 text-center">
          <p className="text-xs sm:text-sm text-[#554C62] font-semibold">
            Já tem uma conta?{' '}
            <Link
              to="/login"
              className="font-black text-[#29183B] hover:text-[#1EBF9A] underline decoration-2 transition-colors"
            >
              Fazer login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
