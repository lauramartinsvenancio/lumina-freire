import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen, Calculator, CheckCircle, Flame, ChevronRight, Star, Trophy,
  PlayCircle, CircleCheck, Sparkles, Layers, Zap, ArrowUpRight, Target, Lock,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { mockLessons } from '../data/mockData'

export default function Trilha() {
  const { profile, completedLessons } = useApp()
  const [activeSubject, setActiveSubject] = useState('Português')

  const totalPoints = profile?.total_points || 250
  const firstName = profile?.full_name?.split(' ')[0] || 'Estudante'

  // Filtrar lições da matéria selecionada
  const subjectLessons = mockLessons.filter((l) => l.subject_name === activeSubject)

  // Agrupar lições da matéria ativa por Sessão
  const sessionsMap = subjectLessons.reduce((acc, lesson) => {
    const sKey = lesson.session_title || 'Geral'
    if (!acc[sKey]) {
      acc[sKey] = {
        num: lesson.session_num || 1,
        title: lesson.session_title || 'Geral',
        lessons: [],
      }
    }
    acc[sKey].lessons.push(lesson)
    return acc
  }, {})

  const sessionsList = Object.values(sessionsMap)

  // Função para verificar se uma sessão está desbloqueada
  // (Sessão 1 está sempre desbloqueada; Sessões seguintes só abrem quando a anterior estiver 100% concluída)
  const isSessionUnlocked = (sIdx) => {
    if (sIdx === 0) return true
    for (let i = 0; i < sIdx; i++) {
      const prevSession = sessionsList[i]
      const allPrevDone = prevSession.lessons.every((l) => completedLessons.includes(l.id))
      if (!allPrevDone) return false
    }
    return true
  }

  // Contadores de progresso por matéria
  const ptTotal = mockLessons.filter((l) => l.subject_name === 'Português').length
  const ptDone = mockLessons.filter((l) => l.subject_name === 'Português' && completedLessons.includes(l.id)).length

  const matTotal = mockLessons.filter((l) => l.subject_name === 'Matemática').length
  const matDone = mockLessons.filter((l) => l.subject_name === 'Matemática' && completedLessons.includes(l.id)).length

  const currentSubjectDone = activeSubject === 'Português' ? ptDone : matDone
  const currentSubjectTotal = activeSubject === 'Português' ? ptTotal : matTotal
  const currentSubjectPct = Math.round((currentSubjectDone / (currentSubjectTotal || 1)) * 100)

  // Meta de XP (próximo marco)
  const nextMilestone = 300
  const pointsProgress = Math.min(100, Math.round((totalPoints / nextMilestone) * 100))

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-12 text-[#29183B] font-sans selection:bg-[#1EBF9A]/30">
      {/* Header */}
      <div className="mb-5 sm:mb-8">
        <span className="text-[11px] sm:text-xs font-black text-[#1EBF9A] uppercase tracking-[0.15em]">
          Olá, {firstName}
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-[#29183B] mt-0.5 sm:mt-1 tracking-tight">
          Sua Trilha de Estudos
        </h1>
        <p className="text-xs sm:text-sm text-[#554C62] mt-0.5 font-medium">
          Escolha a disciplina e avance pelas sessões de atividades
        </p>
      </div>

      {/* PAINEL DE ESTATÍSTICAS ULTRA-RESPONSIVO */}
      <div className="bg-[#29183B] text-white rounded-3xl border-3 border-[#29183B] p-4 sm:p-6 mb-6 sm:mb-8 shadow-[5px_5px_0px_#1EBF9A]">
        <div className="grid grid-cols-3 gap-2 sm:gap-6 divide-x divide-white/10">
          {/* Widget 1: Pontos & XP */}
          <div className="flex flex-col justify-between pr-2 sm:pr-4">
            <div className="flex items-center gap-1.5 mb-1 text-white/70">
              <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1EBF9A] flex-shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold truncate">Pontos XP</span>
            </div>
            <div className="flex items-baseline gap-1 my-0.5">
              <span className="text-lg sm:text-3xl font-black text-white">{totalPoints}</span>
              <span className="text-[10px] sm:text-xs font-bold text-[#1EBF9A]">XP</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-[#1EBF9A] rounded-full transition-all"
                style={{ width: `${pointsProgress}%` }}
              />
            </div>
          </div>

          {/* Widget 2: Liga & Ranking */}
          <div className="flex flex-col justify-between px-2 sm:px-4">
            <div className="flex items-center gap-1.5 mb-1 text-white/70">
              <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1EBF9A] flex-shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold truncate">Liga</span>
            </div>
            <div className="my-0.5">
              <span className="text-xs sm:text-2xl font-black text-white capitalize block truncate">
                {profile?.current_league ? `Liga ${profile.current_league}` : 'Liga Prata'}
              </span>
            </div>
            <Link
              to="/ranking"
              className="inline-flex items-center gap-0.5 text-[10px] sm:text-xs font-bold text-[#1EBF9A] hover:underline truncate"
            >
              <span>Ranking</span>
              <ArrowUpRight className="w-3 h-3 flex-shrink-0" />
            </Link>
          </div>

          {/* Widget 3: Progresso na Matéria Ativa */}
          <div className="flex flex-col justify-between pl-2 sm:pl-4">
            <div className="flex items-center gap-1.5 mb-1 text-white/70">
              <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1EBF9A] flex-shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold truncate">{activeSubject}</span>
            </div>
            <div className="flex items-baseline gap-1 my-0.5">
              <span className="text-lg sm:text-3xl font-black text-white">{currentSubjectPct}%</span>
              <span className="text-[10px] sm:text-xs font-bold text-white/60">
                ({currentSubjectDone}/{currentSubjectTotal})
              </span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-[#1EBF9A] rounded-full transition-all"
                style={{ width: `${currentSubjectPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SELETOR DE TRILHA / DISCIPLINA COM LAYOUT REFINADO */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-10">
        {/* Aba Português */}
        <button
          type="button"
          onClick={() => setActiveSubject('Português')}
          className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-3 text-left transition-all flex flex-col justify-between ${
            activeSubject === 'Português'
              ? 'border-[#29183B] bg-[#29183B] text-white shadow-[4px_4px_0px_#1EBF9A] sm:shadow-[6px_6px_0px_#1EBF9A] scale-[1.01]'
              : 'border-[#29183B] bg-white text-[#29183B] shadow-[3px_3px_0px_#29183B] sm:shadow-[4px_4px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
          }`}
        >
          {/* Top: Ícone isolado */}
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center border-2 mb-3 sm:mb-4 bg-white/10 border-white/20">
            <BookOpen
              className={`w-5 h-5 sm:w-6 sm:h-6 ${
                activeSubject === 'Português' ? 'text-[#1EBF9A]' : 'text-[#29183B]'
              }`}
            />
          </div>

          {/* Conteúdo */}
          <div>
            <div className="flex items-baseline justify-between gap-1 mb-1">
              <h2 className="text-base sm:text-2xl font-black tracking-tight">
                Português
              </h2>
              <span
                className={`text-[10px] sm:text-xs font-black px-2 py-0.5 rounded-md ${
                  activeSubject === 'Português'
                    ? 'bg-[#1EBF9A] text-[#29183B]'
                    : 'bg-[#FAF8F5] text-[#7A7286] border border-[#29183B]/20'
                }`}
              >
                {ptDone}/{ptTotal}
              </span>
            </div>
            <p
              className={`text-[11px] sm:text-sm font-medium line-clamp-1 sm:line-clamp-none ${
                activeSubject === 'Português' ? 'text-white/70' : 'text-[#554C62]'
              }`}
            >
              Leitura, gramática e interpretação.
            </p>
          </div>
        </button>

        {/* Aba Matemática */}
        <button
          type="button"
          onClick={() => setActiveSubject('Matemática')}
          className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-3 text-left transition-all flex flex-col justify-between ${
            activeSubject === 'Matemática'
              ? 'border-[#29183B] bg-[#29183B] text-white shadow-[4px_4px_0px_#1EBF9A] sm:shadow-[6px_6px_0px_#1EBF9A] scale-[1.01]'
              : 'border-[#29183B] bg-white text-[#29183B] shadow-[3px_3px_0px_#29183B] sm:shadow-[4px_4px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
          }`}
        >
          {/* Top: Ícone isolado */}
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center border-2 mb-3 sm:mb-4 bg-white/10 border-white/20">
            <Calculator
              className={`w-5 h-5 sm:w-6 sm:h-6 ${
                activeSubject === 'Matemática' ? 'text-[#1EBF9A]' : 'text-[#29183B]'
              }`}
            />
          </div>

          {/* Conteúdo */}
          <div>
            <div className="flex items-baseline justify-between gap-1 mb-1">
              <h2 className="text-base sm:text-2xl font-black tracking-tight">
                Matemática
              </h2>
              <span
                className={`text-[10px] sm:text-xs font-black px-2 py-0.5 rounded-md ${
                  activeSubject === 'Matemática'
                    ? 'bg-[#1EBF9A] text-[#29183B]'
                    : 'bg-[#FAF8F5] text-[#7A7286] border border-[#29183B]/20'
                }`}
              >
                {matDone}/{matTotal}
              </span>
            </div>
            <p
              className={`text-[11px] sm:text-sm font-medium line-clamp-1 sm:line-clamp-none ${
                activeSubject === 'Matemática' ? 'text-white/70' : 'text-[#554C62]'
              }`}
            >
              Frações, álgebra e geometria.
            </p>
          </div>
        </button>
      </div>

      {/* SESSÕES DA DISCIPLINA ATIVA (COM TRAVA DE PROGRESSÃO) */}
      <div className="space-y-6 sm:space-y-10">
        {sessionsList.map((session, sIdx) => {
          const unlocked = isSessionUnlocked(sIdx)
          const sessionCompleted = session.lessons.filter((l) => completedLessons.includes(l.id)).length
          const sessionTotal = session.lessons.length

          return (
            <div
              key={session.title}
              className={`rounded-3xl border-3 p-5 sm:p-8 transition-all ${
                unlocked
                  ? 'bg-white border-[#29183B] shadow-[5px_5px_0px_#29183B] sm:shadow-[6px_6px_0px_#29183B]'
                  : 'bg-[#FAF8F5] border-[#29183B]/25 opacity-85 shadow-[3px_3px_0px_#29183B]/10'
              }`}
            >
              {/* Cabeçalho da Sessão */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 sm:pb-5 mb-5 sm:mb-6 border-b-2 border-[#29183B]/10">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border-2 flex items-center justify-center font-black text-base flex-shrink-0 ${
                      unlocked
                        ? 'bg-[#E8F9F5] border-[#1EBF9A] text-[#1EBF9A] shadow-[2px_2px_0px_#1EBF9A]'
                        : 'bg-white border-[#29183B]/20 text-[#7A7286]'
                    }`}
                  >
                    {unlocked ? (
                      session.num || sIdx + 1
                    ) : (
                      <Lock className="w-5 h-5 text-[#7A7286]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`text-[10px] sm:text-xs font-black uppercase tracking-wider block ${
                        unlocked ? 'text-[#1EBF9A]' : 'text-[#7A7286]'
                      }`}
                    >
                      Sessão {session.num || sIdx + 1}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-black text-[#29183B] tracking-tight truncate">
                      {session.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  {unlocked ? (
                    <div className="text-left sm:text-right">
                      <span className="text-xs font-bold text-[#554C62]">
                        {sessionCompleted} de {sessionTotal} concluídas
                      </span>
                      <div className="w-28 sm:w-32 h-2 bg-[#FAF8F5] border border-[#29183B]/20 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full bg-[#1EBF9A] rounded-full transition-all"
                          style={{ width: `${(sessionCompleted / sessionTotal) * 100}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A7286] bg-white border border-[#29183B]/20 px-3 py-1 rounded-full">
                      <Lock className="w-3.5 h-3.5" />
                      Conclua a Sessão {sIdx} para desbloquear
                    </span>
                  )}
                </div>
              </div>

              {/* Lista de Atividades dentro da Sessão */}
              <div className="space-y-3.5">
                {session.lessons.map((lesson, aIdx) => {
                  const done = completedLessons.includes(lesson.id)

                  if (!unlocked) {
                    // Atividade Bloqueada (não clicável)
                    return (
                      <div
                        key={lesson.id}
                        className="flex items-center gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl border-2 border-[#29183B]/20 bg-white/60 cursor-not-allowed opacity-75 select-none"
                      >
                        <div className="w-10 h-10 rounded-xl border-2 border-[#29183B]/20 bg-[#FAF8F5] text-[#7A7286] flex items-center justify-center flex-shrink-0">
                          <Lock className="w-4 h-4 text-[#7A7286]" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="font-black text-sm sm:text-base text-[#7A7286] truncate mb-1">
                            {lesson.title}
                          </h4>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold text-[#7A7286] truncate">
                              {lesson.topic}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.2 rounded-md bg-white border border-[#29183B]/20 text-[#7A7286] flex-shrink-0">
                              Bloqueado
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 opacity-60">
                          <span className="text-xs font-bold text-[#7A7286] bg-white px-2.5 py-1 rounded-lg border border-[#29183B]/20">
                            +{lesson.points_reward} pts
                          </span>
                          <Lock className="w-4 h-4 text-[#7A7286]" />
                        </div>
                      </div>
                    )
                  }

                  // Atividade Desbloqueada (clicável)
                  return (
                    <Link
                      key={lesson.id}
                      to={`/licao/${lesson.id}`}
                      className={`flex items-center gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl border-2 transition-all group ${
                        done
                          ? 'border-[#1EBF9A] bg-[#E8F9F5] shadow-[2px_2px_0px_#1EBF9A] sm:shadow-[3px_3px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5'
                          : 'border-[#29183B] bg-[#FAF8F5] shadow-[2px_2px_0px_#29183B] sm:shadow-[3px_3px_0px_#29183B] hover:bg-white hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
                      }`}
                    >
                      {/* Indicador Numérico da Atividade */}
                      <div
                        className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center flex-shrink-0 ${
                          done
                            ? 'bg-[#1EBF9A] border-[#1EBF9A] text-[#29183B]'
                            : 'bg-white border-[#29183B]/30 text-[#29183B]'
                        }`}
                      >
                        {done ? (
                          <CheckCircle className="w-5 h-5 text-[#29183B]" strokeWidth={2.5} />
                        ) : (
                          <span className="text-sm font-black">{aIdx + 1}</span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-black text-sm sm:text-base text-[#29183B] truncate group-hover:text-[#1EBF9A] transition-colors mb-1">
                          {lesson.title}
                        </h4>

                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-[#1EBF9A] truncate">
                            {lesson.topic}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.2 rounded-md bg-white border border-[#29183B]/20 text-[#554C62] flex-shrink-0">
                            {lesson.difficulty === 'basico'
                              ? 'Básico'
                              : lesson.difficulty === 'intermediario'
                              ? 'Intermediário'
                              : 'Avançado'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                        <span className="text-xs font-black text-[#29183B] bg-white px-2.5 py-1 rounded-lg border border-[#29183B]/20">
                          +{lesson.points_reward} pts
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#7A7286] group-hover:text-[#29183B] transition-colors" />
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
