import { useState } from 'react'
import {
  GraduationCap, MapPin, Check, Loader, CreditCard, Flame,
  Trophy, Calendar, User, School, Bell, Sparkles, LogOut,
  ShieldCheck, CheckCircle2, ChevronRight,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Logo } from '../components/Logo'

const grades = [
  { value: '6ano', label: '6º Ano' },
  { value: '7ano', label: '7º Ano' },
  { value: '8ano', label: '8º Ano' },
  { value: '9ano', label: '9º Ano' },
]

const leagueLabels = {
  bronze: 'Liga Bronze',
  prata: 'Liga Prata',
  ouro: 'Liga Ouro',
  diamante: 'Liga Diamante',
}

export default function Configuracoes() {
  const { profile, setProfile, user, logout } = useApp()
  const [form, setForm] = useState({
    full_name: profile?.full_name || '',
    guardian_email: profile?.guardian_email || '',
    school_name: profile?.school_name || '',
    grade_level: profile?.grade_level || '8ano',
    city: profile?.city || '',
    state: profile?.state || '',
  })

  // Preferências
  const [notifications, setNotifications] = useState(true)

  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleGrade = (g) => setForm((prev) => ({ ...prev, grade_level: g }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    await new Promise((r) => setTimeout(r, 600))
    setProfile({ ...profile, ...form })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
    setSaving(false)
  }

  if (!profile) return null

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-12 text-[#29183B] font-sans selection:bg-[#1EBF9A]/30">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <span className="text-xs font-black text-[#1EBF9A] uppercase tracking-[0.15em]">
          Painel do Estudante
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-[#29183B] mt-0.5 tracking-tight">
          Configurações da Conta
        </h1>
        <p className="text-xs sm:text-sm text-[#554C62] mt-1 font-medium">
          Gerencie suas informações cadastrais, ano escolar e preferências de estudo
        </p>
      </div>

      {/* GRID PRINCIPAL EM 2 COLUNAS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* COLUNA ESQUERDA: CARD DE PERFIL E ESTATÍSTICAS */}
        <div className="space-y-6">
          {/* Card de Perfil */}
          <div className="bg-white rounded-3xl border-3 border-[#29183B] p-6 shadow-[5px_5px_0px_#29183B] flex flex-col items-center text-center">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-3xl bg-[#29183B] text-[#1EBF9A] border-3 border-[#29183B] flex items-center justify-center text-3xl font-black shadow-[4px_4px_0px_#1EBF9A] mb-4">
              {profile.full_name?.charAt(0).toUpperCase() || 'L'}
            </div>

            <h2 className="font-black text-lg sm:text-xl text-[#29183B]">
              {profile.full_name || 'Estudante'}
            </h2>
            <p className="text-xs text-[#7A7286] font-medium mt-0.5 mb-3 break-all">
              {user?.email || 'estudante@lumina.com'}
            </p>

            <span
              className={`inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-full border-2 ${
                profile.access_type === 'gov'
                  ? 'bg-[#E8F9F5] text-[#1EBF9A] border-[#1EBF9A]'
                  : 'bg-[#FAF8F5] text-[#29183B] border-[#29183B]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#1EBF9A]" />
              {profile.access_type === 'gov' ? 'Acesso Gratuito Gov.br' : 'Plano Assinante Lumina'}
            </span>
          </div>

          {/* Card de Estatísticas do Estudante */}
          <div className="bg-white rounded-3xl border-3 border-[#29183B] p-5 sm:p-6 shadow-[5px_5px_0px_#29183B] space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#7A7286] mb-3">
              Suas Conquistas
            </h3>

            {/* Métrica 1: Pontos */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF8F5] border-2 border-[#29183B]/15">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white border border-[#29183B]/20 flex items-center justify-center text-[#1EBF9A]">
                  <Flame className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#554C62]">Pontuação Total</span>
              </div>
              <span className="font-black text-sm text-[#29183B]">
                {profile.total_points || 0} XP
              </span>
            </div>

            {/* Métrica 2: Liga */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF8F5] border-2 border-[#29183B]/15">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white border border-[#29183B]/20 flex items-center justify-center text-[#1EBF9A]">
                  <Trophy className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#554C62]">Divisão Atual</span>
              </div>
              <span className="font-black text-sm text-[#29183B]">
                {leagueLabels[profile.current_league] || 'Liga Prata'}
              </span>
            </div>

            {/* Métrica 3: Ano Escolar */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF8F5] border-2 border-[#29183B]/15">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white border border-[#29183B]/20 flex items-center justify-center text-[#1EBF9A]">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#554C62]">Ano Escolar</span>
              </div>
              <span className="font-black text-sm text-[#29183B]">
                {profile.grade_level ? `${profile.grade_level.replace('ano', 'º')} Ano` : '8º Ano'}
              </span>
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA: FORMULÁRIO DE EDIÇÃO E PREFERÊNCIAS */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[6px_6px_0px_#29183B] space-y-6">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#29183B] pb-3 border-b-2 border-[#29183B]/10">
                Informações Pessoais
              </h2>
            </div>

            {/* Nome Completo */}
            <div>
              <label className="text-xs font-black text-[#29183B] uppercase tracking-wider block mb-2">
                Nome completo
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7286]" />
                <input
                  type="text"
                  value={form.full_name}
                  onChange={handleChange('full_name')}
                  placeholder="Seu nome completo"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs sm:text-sm font-semibold text-[#29183B] focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                />
              </div>
            </div>

            {/* E-mail do Responsável */}
            <div>
              <label className="text-xs font-black text-[#29183B] uppercase tracking-wider block mb-2">
                E-mail do Responsável (Pai, Mãe ou Tutor)
              </label>
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1EBF9A]" />
                <input
                  type="email"
                  value={form.guardian_email}
                  onChange={handleChange('guardian_email')}
                  placeholder="responsavel@email.com"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs sm:text-sm font-semibold text-[#29183B] focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                />
              </div>
            </div>

            {/* Escola */}
            <div>
              <label className="text-xs font-black text-[#29183B] uppercase tracking-wider block mb-2">
                Escola ou Colégio
              </label>
              <div className="relative">
                <School className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7286]" />
                <input
                  type="text"
                  value={form.school_name}
                  onChange={handleChange('school_name')}
                  placeholder="Nome da sua escola"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs sm:text-sm font-semibold text-[#29183B] focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                />
              </div>
            </div>

            {/* Ano Escolar (Fundamental II apenas) */}
            <div>
              <label className="text-xs font-black text-[#29183B] uppercase tracking-wider block mb-2">
                Ano escolar (Fundamental II)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {grades.map((g) => (
                  <button
                    key={g.value}
                    type="button"
                    onClick={() => handleGrade(g.value)}
                    className={`py-3 px-2 rounded-2xl border-2 text-xs font-black transition-all ${
                      form.grade_level === g.value
                        ? 'border-[#29183B] bg-[#29183B] text-white shadow-[3px_3px_0px_#1EBF9A] scale-[1.02]'
                        : 'border-[#29183B] bg-[#FAF8F5] text-[#29183B] hover:bg-white hover:shadow-none'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cidade e Estado */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="text-xs font-black text-[#29183B] uppercase tracking-wider block mb-2">
                  Cidade
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7286]" />
                  <input
                    type="text"
                    value={form.city}
                    onChange={handleChange('city')}
                    placeholder="Sua cidade"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs sm:text-sm font-semibold text-[#29183B] focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-black text-[#29183B] uppercase tracking-wider block mb-2">
                  UF (Estado)
                </label>
                <input
                  type="text"
                  value={form.state}
                  onChange={handleChange('state')}
                  maxLength={2}
                  placeholder="EX: SP"
                  className="w-full px-4 py-3.5 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] text-xs sm:text-sm font-semibold text-[#29183B] uppercase text-center focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] transition-all"
                />
              </div>
            </div>

            {/* Preferências de Estudo */}
            <div className="pt-4 border-t-2 border-[#29183B]/10 space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#7A7286] mb-3">
                Preferências de Estudo
              </h3>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF8F5] border-2 border-[#29183B]/15">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-[#1EBF9A]" />
                  <div>
                    <p className="text-xs font-bold text-[#29183B]">Lembretes de Estudo Diário</p>
                    <p className="text-[11px] text-[#7A7286]">Receber avisos para manter a sequência ativa</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors border-2 border-[#29183B] ${
                    notifications ? 'bg-[#1EBF9A]' : 'bg-[#FAF8F5]'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-full bg-[#29183B] transition-transform ${
                      notifications ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Mensagem de Feedback e Botão Salvar */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className="w-full py-4 bg-[#29183B] text-white font-black rounded-2xl border-3 border-[#29183B] shadow-[5px_5px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
              >
                {saving ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : saved ? (
                  <CheckCircle2 className="w-5 h-5 text-[#1EBF9A]" />
                ) : null}
                <span>
                  {saving
                    ? 'Salvando alterações...'
                    : saved
                    ? 'Alterações salvas com sucesso!'
                    : 'Salvar alterações'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* SEÇÃO INFERIOR: DESCONECTAR DA CONTA */}
      <div className="mt-10 pt-6 border-t-2 border-[#29183B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-black text-sm text-[#29183B]">Sessão da Conta</h3>
          <p className="text-xs text-[#7A7286]">Deseja encerrar a sessão neste dispositivo?</p>
        </div>

        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border-2 border-red-500/30 bg-white text-red-600 hover:bg-red-50 hover:border-red-600 text-xs font-black transition-all shadow-[2px_2px_0px_#dc2626] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none cursor-pointer self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" />
          <span>Desconectar da conta</span>
        </button>
      </div>
    </div>
  )
}
