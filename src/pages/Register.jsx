import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Mail, Lock, ArrowLeft, Loader, User, GraduationCap,
  CreditCard, ShieldCheck, ArrowRight, CheckCircle2,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Logo } from '../components/Logo'

const grades = ['6ano', '7ano', '8ano', '9ano']

export default function Register() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const initialAccess = params.get('access')

  // 'choice' | 'gov' | 'subscription'
  const [accessMode, setAccessMode] = useState(initialAccess || null)
  const { login } = useApp()

  // Form states for subscription
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [grade, setGrade] = useState('8ano')
  const [school, setSchool] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const acc = params.get('access')
    if (acc === 'gov' || acc === 'subscription') {
      setAccessMode(acc)
    } else {
      setAccessMode(null)
    }
  }, [params])

  // Login via Gov.br
  const handleGovLogin = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))

    const user = { id: `user-gov-${Date.now()}`, email: 'aluno@escola.gov.br' }
    const profile = {
      id: `profile-gov-${Date.now()}`,
      full_name: 'Estudante da Rede Pública',
      email: 'aluno@escola.gov.br',
      total_points: 0,
      current_league: 'bronze',
      grade_level: '8ano',
      school_name: 'Escola Municipal',
      city: '',
      state: '',
      access_type: 'gov',
    }
    login(user, profile)
    navigate('/trilha')
    setLoading(false)
  }

  // Cadastro de Assinatura
  const handleSubscriptionSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))

    const user = { id: `user-${Date.now()}`, email }
    const profile = {
      id: `profile-${Date.now()}`,
      full_name: name,
      email,
      total_points: 0,
      current_league: 'bronze',
      grade_level: grade,
      school_name: school || 'Não informada',
      city: '',
      state: '',
      access_type: 'subscription',
    }
    login(user, profile)
    navigate('/trilha')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29183B] flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12 font-sans selection:bg-[#1EBF9A]/30">
      <div className="w-full max-w-md sm:max-w-lg">
        {/* Header com Logo */}
        <div className="mb-6 sm:mb-8 flex flex-col items-center text-center">
          <Logo />
        </div>

        {/* TELA 1: ESCOLHA DE ACESSO */}
        {!accessMode && (
          <div>
            <div className="text-center mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-4xl font-black text-[#29183B] mb-2 tracking-tight">
                Como você vai entrar?
              </h1>
              <p className="text-[#554C62] text-xs sm:text-base">
                Selecione abaixo o seu tipo de acesso:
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
                className="w-full text-left bg-white rounded-3xl border-3 border-[#29183B] p-5 sm:p-7 shadow-[5px_5px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#1EBF9A] transition-all group flex flex-col justify-between"
              >
                {/* Linha Superior: Logo + Título + Tag */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-14 h-11 sm:w-16 sm:h-12 rounded-2xl bg-white border-2 border-[#29183B] flex items-center justify-center p-1.5 shadow-[2px_2px_0px_#29183B] flex-shrink-0">
                      <img src="/govbr.png" alt="gov.br" className="w-full h-full object-contain" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg sm:text-xl font-black text-[#29183B] group-hover:text-[#1EBF9A] transition-colors leading-tight">
                        Entrar com Gov.br
                      </h2>
                      <p className="text-[11px] sm:text-xs font-bold text-[#7A7286] mt-0.5 truncate">
                        Estudantes da rede pública
                      </p>
                    </div>
                  </div>
                  <span className="bg-[#1EBF9A] text-[#29183B] text-[11px] sm:text-xs font-black px-2.5 py-1 rounded-full border border-[#29183B] flex-shrink-0">
                    100% Grátis
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#554C62] leading-relaxed mb-4 font-medium">
                  Acesso gratuito com validação direta pela sua conta Gov.br.
                </p>

                {/* Rodapé do Card com espaçamento seguro */}
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#29183B]/10">
                  <span className="text-[11px] sm:text-xs font-bold text-[#1EBF9A] truncate">
                    Acesso exclusivo via Gov.br
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-black text-[#29183B] group-hover:translate-x-1 transition-transform flex-shrink-0">
                    Acessar <ArrowRight className="w-4 h-4 text-[#1EBF9A]" />
                  </span>
                </div>
              </button>

              {/* Opção 2: Assinatura de Plano */}
              <button
                type="button"
                onClick={() => {
                  setAccessMode('subscription')
                  setParams({ access: 'subscription' })
                }}
                className="w-full text-left bg-white rounded-3xl border-3 border-[#29183B] p-5 sm:p-7 shadow-[5px_5px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#29183B] transition-all group flex flex-col justify-between"
              >
                {/* Linha Superior: Ícone + Título + Tag */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#FAF8F5] border-2 border-[#29183B] flex items-center justify-center text-[#29183B] flex-shrink-0">
                      <CreditCard className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg sm:text-xl font-black text-[#29183B] group-hover:text-[#1EBF9A] transition-colors leading-tight">
                        Assinar Plano de Estudos
                      </h2>
                      <p className="text-[11px] sm:text-xs font-bold text-[#7A7286] mt-0.5 truncate">
                        Acesso direto sem Gov.br
                      </p>
                    </div>
                  </div>
                  <span className="bg-[#29183B] text-white text-[11px] sm:text-xs font-black px-2.5 py-1 rounded-full flex-shrink-0">
                    R$ 19,90/mês
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#554C62] leading-relaxed mb-4 font-medium">
                  Acesso ilimitado e sem burocracia para qualquer estudante.
                </p>

                {/* Rodapé do Card com espaçamento seguro */}
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#29183B]/10">
                  <span className="text-[11px] sm:text-xs font-bold text-[#7A7286] truncate">
                    Sem necessidade de verificação
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-black text-[#29183B] group-hover:translate-x-1 transition-transform flex-shrink-0">
                    Criar conta <ArrowRight className="w-4 h-4 text-[#1EBF9A]" />
                  </span>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* TELA 2A: FLUXO GOV.BR */}
        {accessMode === 'gov' && (
          <div className="bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-10 shadow-[6px_6px_0px_#1EBF9A] text-center">
            <button
              type="button"
              onClick={() => {
                setAccessMode(null)
                setParams({})
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A7286] hover:text-[#29183B] mb-6 transition-colors self-start"
            >
              <ArrowLeft className="w-4 h-4" />
              Escolher outra forma de acesso
            </button>

            {/* Logo Gov.br Oficial */}
            <div className="w-32 h-18 sm:w-36 sm:h-20 rounded-3xl bg-white border-2 border-[#29183B] flex items-center justify-center p-3 shadow-[4px_4px_0px_#1EBF9A] mx-auto mb-6">
              <img src="/govbr.png" alt="gov.br" className="w-full h-full object-contain" />
            </div>

            <h1 className="text-xl sm:text-3xl font-black text-[#29183B] mb-2 tracking-tight">
              Acesso Gratuito via Gov.br
            </h1>
            <p className="text-xs sm:text-sm text-[#554C62] leading-relaxed max-w-sm mx-auto mb-8 font-medium">
              O acesso gratuito é exclusivo para estudantes da rede pública e é realizado diretamente através da sua conta Gov.br.
            </p>

            {/* Botão Oficial Gov.br */}
            <button
              type="button"
              onClick={handleGovLogin}
              disabled={loading}
              className="w-full py-4 px-6 bg-[#1351B4] hover:bg-[#0C326F] text-white font-extrabold rounded-2xl border-2 border-[#29183B] shadow-[4px_4px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center justify-center gap-2 text-base sm:text-lg"
            >
              {loading ? (
                <Loader className="w-5 h-5 animate-spin" />
              ) : (
                <span>Entrar com gov.br</span>
              )}
            </button>

            <div className="mt-6 pt-6 border-t border-[#29183B]/10 text-xs text-[#7A7286] font-medium flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1EBF9A]" />
              <span>Ambiente seguro de autenticação oficial</span>
            </div>
          </div>
        )}

        {/* TELA 2B: FLUXO DE ASSINATURA AJUSTADO */}
        {accessMode === 'subscription' && (
          <div className="bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-9 shadow-[6px_6px_0px_#29183B]">
            {/* Voltar */}
            <button
              type="button"
              onClick={() => {
                setAccessMode(null)
                setParams({})
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A7286] hover:text-[#29183B] mb-5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Escolher outra forma de acesso
            </button>

            {/* Cabeçalho do formulário */}
            <div className="mb-6 pb-5 border-b-2 border-[#29183B]/10">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h1 className="text-xl sm:text-3xl font-black text-[#29183B] tracking-tight">
                  Criar sua conta
                </h1>
                <span className="bg-[#E8F9F5] text-[#1EBF9A] border border-[#1EBF9A]/40 text-xs font-black px-2.5 py-1 rounded-full flex-shrink-0">
                  R$ 19,90/mês
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#554C62] font-medium">
                Preencha seus dados para ter acesso imediato à plataforma.
              </p>
            </div>

            <form onSubmit={handleSubscriptionSubmit} className="space-y-4 text-left">
              {/* Nome */}
              <div>
                <label className="text-xs sm:text-sm font-bold text-[#29183B] mb-1.5 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#1EBF9A]" /> Nome completo
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Como quer ser chamado?"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-medium text-[#29183B] placeholder:text-[#7A7286]/60 focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-xs sm:text-sm font-bold text-[#29183B] mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#1EBF9A]" /> Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.melhor@email.com"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-medium text-[#29183B] placeholder:text-[#7A7286]/60 focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                  required
                />
              </div>

              {/* Senha */}
              <div>
                <label className="text-xs sm:text-sm font-bold text-[#29183B] mb-1.5 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#1EBF9A]" /> Senha de acesso
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-medium text-[#29183B] placeholder:text-[#7A7286]/60 focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                  required
                  minLength={6}
                />
              </div>

              {/* Ano escolar */}
              <div>
                <label className="text-xs sm:text-sm font-bold text-[#29183B] mb-2 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#1EBF9A]" /> Em qual ano escolar você está?
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {grades.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGrade(g)}
                      className={`py-2.5 sm:py-3 rounded-2xl border-2 text-xs sm:text-sm font-black transition-all ${
                        grade === g
                          ? 'border-[#29183B] bg-[#29183B] text-white shadow-[2px_2px_0px_#1EBF9A]'
                          : 'border-[#29183B] bg-[#FAF8F5] text-[#29183B] hover:bg-white'
                      }`}
                    >
                      {g.replace('ano', 'º ano')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Escola */}
              <div>
                <label className="text-xs sm:text-sm font-bold text-[#29183B] mb-1.5 block">
                  Escola <span className="text-[#7A7286] font-normal">(opcional)</span>
                </label>
                <input
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="Nome da sua escola"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-sm font-medium text-[#29183B] placeholder:text-[#7A7286]/60 focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                />
              </div>

              {/* Botão de Envio */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#29183B] text-white font-black text-base rounded-2xl border-2 border-[#29183B] shadow-[4px_4px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-6"
              >
                {loading ? <Loader className="w-5 h-5 animate-spin" /> : null}
                {loading ? 'Criando conta...' : 'Concluir cadastro e começar'}
              </button>
            </form>
          </div>
        )}

        {/* Rodapé */}
        <p className="text-center text-xs sm:text-sm text-[#7A7286] mt-6">
          Já possui cadastro?{' '}
          <Link to="/login" className="font-bold text-[#1EBF9A] hover:underline">
            Entrar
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
