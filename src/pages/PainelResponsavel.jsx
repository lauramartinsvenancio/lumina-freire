import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Users, CreditCard, ShieldCheck, GraduationCap, Trophy,
  Flame, CheckCircle2, ArrowRight, BookOpen, Clock,
  Calendar, Check, AlertCircle, Sparkles, LogOut, ChevronRight
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Logo } from '../components/Logo'

export default function PainelResponsavel() {
  const navigate = useNavigate()
  const { profile, setProfile, logout } = useApp()
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [processingPayment, setProcessingPayment] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  // Informações do responsável e do aluno
  const guardianName = profile?.role === 'guardian' ? profile.full_name : 'Responsável Legal'
  const guardianEmail = profile?.role === 'guardian' ? profile.email : (profile?.guardian_email || 'responsavel@email.com')
  const studentName = profile?.role === 'guardian' ? (profile?.student_name || 'Laura Martins') : (profile?.full_name || 'Laura Martins')
  const studentGrade = profile?.grade_level === '8ano' ? '8º Ano' : (profile?.grade_level || '8º Ano')
  const schoolName = profile?.school_name || 'ETEC José Miguel Soares'
  const currentAccess = profile?.access_type || 'gov'

  const handleUpgrade = async (planType) => {
    setSelectedPlan(planType)
    setProcessingPayment(true)
    await new Promise((r) => setTimeout(r, 1200))
    setProcessingPayment(false)
    setPaymentSuccess(true)

    // Atualiza o perfil para o plano pago contratado
    if (profile) {
      setProfile({
        ...profile,
        access_type: 'subscription',
        subscription_plan: planType,
        subscription_date: new Date().toLocaleDateString('pt-BR'),
      })
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29183B] font-sans antialiased selection:bg-[#1EBF9A]/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b-2 border-[#29183B]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between">
          <Link to="/responsavel">
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#29183B] text-white text-xs sm:text-sm font-bold hover:bg-[#29183B]/90 transition-all cursor-pointer border-2 border-[#29183B] shadow-[2px_2px_0px_#29183B]"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair da Conta</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        {/* Banner de Boas-Vindas */}
        <div className="bg-[#29183B] text-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[6px_6px_0px_#1EBF9A] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full border border-white/20 text-xs font-black text-[#1EBF9A] uppercase tracking-wider mb-2">
              <Users className="w-3.5 h-3.5 text-[#1EBF9A]" />
              Área da Família & Responsáveis
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Olá, {guardianName}
            </h1>
            <p className="text-xs sm:text-sm text-white/70 mt-1 font-medium">
              E-mail cadastrado: <strong>{guardianEmail}</strong> · Acompanhe o aprendizado e gerencie as assinaturas.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-center">
              <span className="text-[10px] font-black uppercase text-[#1EBF9A] block">Estudantes</span>
              <span className="text-xl font-black text-white">1 Filho(a)</span>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-center">
              <span className="text-[10px] font-black uppercase text-[#1EBF9A] block">Status do Plano</span>
              <span className="text-xs font-black bg-[#1EBF9A] text-[#29183B] px-2 py-0.5 rounded-md mt-0.5 inline-block">
                {currentAccess === 'gov' ? 'Gov.br Ativo' : 'Plano Pago Ativo'}
              </span>
            </div>
          </div>
        </div>

        {/* GRID: ESTUDANTE VINCULADO + RELATÓRIO DE DESEMPENHO */}
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Card do Estudante */}
          <div className="lg:col-span-1 bg-white rounded-3xl border-3 border-[#29183B] p-6 shadow-[5px_5px_0px_#29183B] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b-2 border-[#29183B]/10">
                <span className="text-xs font-black text-[#1EBF9A] uppercase tracking-wider">
                  Estudante Vinculado(a)
                </span>
                <span className="text-[11px] font-bold bg-[#FAF8F5] border border-[#29183B]/20 px-2.5 py-0.5 rounded-full">
                  {studentGrade}
                </span>
              </div>

              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-[#29183B] text-[#1EBF9A] border-2 border-[#29183B] flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_#1EBF9A]">
                  {studentName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-black text-[#29183B] leading-tight">
                    {studentName}
                  </h3>
                  <p className="text-xs text-[#554C62] font-semibold mt-0.5">
                    {schoolName}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5] border border-[#29183B]/15">
                  <span className="text-xs font-bold text-[#554C62] flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-500" /> Pontos XP
                  </span>
                  <span className="text-sm font-black text-[#29183B]">
                    {profile?.total_points || 300} XP
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5] border border-[#29183B]/15">
                  <span className="text-xs font-bold text-[#554C62] flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-500" /> Liga Atual
                  </span>
                  <span className="text-sm font-black text-[#29183B] capitalize">
                    {profile?.current_league ? `Liga ${profile.current_league}` : 'Liga Prata'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5] border border-[#29183B]/15">
                  <span className="text-xs font-bold text-[#554C62] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1EBF9A]" /> Aproveitamento Quizzes
                  </span>
                  <span className="text-sm font-black text-[#1EBF9A]">
                    100% de Acertos
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Relatório de Desempenho Pedagógico */}
          <div className="lg:col-span-2 bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[5px_5px_0px_#29183B] flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b-2 border-[#29183B]/10">
                <div>
                  <span className="text-xs font-black text-[#1EBF9A] uppercase tracking-wider">
                    Relatório Pedagógico da Família
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#29183B]">
                    Evolução nos Conteúdos do 6º ao 9º Ano
                  </h2>
                </div>
                <span className="text-xs font-bold text-[#554C62] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#29183B]/20 self-start sm:self-auto">
                  Atualizado em tempo real
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {/* Disciplina Português */}
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#29183B] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-black text-[#1EBF9A] uppercase">Língua Portuguesa</span>
                      <span className="text-[11px] font-black bg-white border border-[#29183B]/20 px-2 py-0.5 rounded-md">2 de 4 Lições</span>
                    </div>
                    <h4 className="font-extrabold text-[#29183B] text-sm mb-1">Leitura & Interpretação</h4>
                    <p className="text-xs text-[#554C62]">Ótimo domínio em identificação de tema central e tipos de texto.</p>
                  </div>
                  <div className="w-full h-2 bg-white border border-[#29183B]/20 rounded-full overflow-hidden mt-4">
                    <div className="h-full bg-[#1EBF9A] rounded-full w-1/2" />
                  </div>
                </div>

                {/* Disciplina Matemática */}
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#29183B] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-black text-[#1EBF9A] uppercase">Matemática</span>
                      <span className="text-[11px] font-black bg-white border border-[#29183B]/20 px-2 py-0.5 rounded-md">1 de 4 Lições</span>
                    </div>
                    <h4 className="font-extrabold text-[#29183B] text-sm mb-1">Frações & Operações</h4>
                    <p className="text-xs text-[#554C62]">Concluiu com sucesso adição e MMC. Próximo tópico: Equações.</p>
                  </div>
                  <div className="w-full h-2 bg-white border border-[#29183B]/20 rounded-full overflow-hidden mt-4">
                    <div className="h-full bg-[#1EBF9A] rounded-full w-1/4" />
                  </div>
                </div>
              </div>

              {/* Dica Pedagógica para os Pais */}
              <div className="p-4 rounded-2xl bg-[#E8F9F5] border-2 border-[#1EBF9A] flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#1EBF9A] flex-shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#29183B] leading-relaxed font-medium">
                  <strong>Dica para a Família:</strong> O estudante tem mantido uma frequência constante. Incentive a resolução dos simulados aos finais de semana para fixação dos conteúdos!
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
