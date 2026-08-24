import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Award, Lock, Star, Flame, Trophy, Crown, BookOpen,
  Calculator, Zap, Sparkles, CheckCircle2, ChevronRight,
  TrendingUp, Layers, Check,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { mockAchievements } from '../data/mockData'

const iconMap = {
  Award: Award,
  Flame: Flame,
  BookOpen: BookOpen,
  Calculator: Calculator,
  Star: Star,
  Zap: Zap,
  Trophy: Trophy,
  Crown: Crown,
}

const categories = ['Todas', 'Jornada', 'Disciplinas', 'XP']

export default function Conquistas() {
  const { unlockedAchievements, completedLessons, profile } = useApp()
  const [selectedCategory, setSelectedCategory] = useState('Todas')

  const totalPoints = profile?.total_points || 250
  const unlockedSet = new Set(unlockedAchievements)

  // Calcular progresso real de cada conquista
  const getProgressInfo = (achievement) => {
    if (unlockedSet.has(achievement.id)) {
      return { pct: 100, current: achievement.condition_value, target: achievement.condition_value, isUnlocked: true }
    }

    if (achievement.condition_type === 'lessons_completed') {
      const current = completedLessons.length
      const target = achievement.condition_value || 1
      const pct = Math.min(100, Math.round((current / target) * 100))
      return { pct, current, target, isUnlocked: current >= target }
    }

    if (achievement.condition_type === 'points_milestone') {
      const current = totalPoints
      const target = achievement.condition_value || 100
      const pct = Math.min(100, Math.round((current / target) * 100))
      return { pct, current, target, isUnlocked: current >= target }
    }

    return { pct: 0, current: 0, target: 1, isUnlocked: false }
  }

  // Lista enriquecida com dados de progresso
  const achievementsWithProgress = mockAchievements.map((ach) => {
    const prog = getProgressInfo(ach)
    return {
      ...ach,
      ...prog,
    }
  })

  // Contadores
  const total = mockAchievements.length
  const unlockedCount = achievementsWithProgress.filter((a) => a.isUnlocked).length

  // Filtragem por categoria
  const filteredAchievements = achievementsWithProgress.filter((a) => {
    if (selectedCategory === 'Todas') return true
    return a.category === selectedCategory
  })

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-12 text-[#29183B] font-sans selection:bg-[#1EBF9A]/30">
      {/* Header */}
      <div className="mb-5 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-[#29183B] tracking-tight">
          Conquistas
        </h1>
        <p className="text-xs sm:text-sm text-[#554C62] mt-0.5 font-medium">
          Desbloqueie medalhas ao avançar nas lições e acumular pontos
        </p>
      </div>

      {/* BANNER DE PROGRESSO SIMPLES E LIMPO */}
      <div className="bg-[#29183B] text-white rounded-2xl sm:rounded-3xl border-3 border-[#29183B] p-4 sm:p-5 mb-6 sm:mb-8 shadow-[4px_4px_0px_#1EBF9A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#1EBF9A] text-[#29183B] flex items-center justify-center font-black flex-shrink-0 shadow-[2px_2px_0px_#FAF8F5]">
            <Trophy className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-white">
              {unlockedCount} de {total} Conquistas Desbloqueadas
            </h2>
            <p className="text-xs text-white/70 font-medium">
              {total - unlockedCount === 0
                ? 'Parabéns! Você completou toda a coleção!'
                : `Faltam ${total - unlockedCount} para completar a coleção`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-56">
          <div className="flex-1 h-2.5 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1EBF9A] rounded-full transition-all duration-500"
              style={{ width: `${(unlockedCount / (total || 1)) * 100}%` }}
            />
          </div>
          <span className="text-xs font-black text-[#1EBF9A] whitespace-nowrap">
            {Math.round((unlockedCount / (total || 1)) * 100)}%
          </span>
        </div>
      </div>

      {/* FILTROS POR CATEGORIA */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat
          const count =
            cat === 'Todas'
              ? mockAchievements.length
              : mockAchievements.filter((a) => a.category === cat).length

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all whitespace-nowrap border-2 ${
                isActive
                  ? 'bg-[#29183B] text-white border-[#29183B] shadow-[2px_2px_0px_#1EBF9A]'
                  : 'bg-white text-[#29183B] border-[#29183B] shadow-[2px_2px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
              }`}
            >
              {cat} ({count})
            </button>
          )
        })}
      </div>

      {/* GRID DE CARDS DE CONQUISTAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAchievements.map((achievement) => {
          const Icon = iconMap[achievement.icon] || Award
          const unlocked = achievement.isUnlocked

          return (
            <div
              key={achievement.id}
              className={`p-4 sm:p-5 rounded-2xl sm:rounded-3xl border-3 transition-all flex flex-col justify-between ${
                unlocked
                  ? 'bg-[#E8F9F5] border-[#1EBF9A] shadow-[4px_4px_0px_#1EBF9A]'
                  : 'bg-white border-[#29183B] shadow-[3px_3px_0px_#29183B]'
              }`}
            >
              <div>
                {/* Topo do Card */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center flex-shrink-0 ${
                        unlocked
                          ? 'bg-[#1EBF9A] border-[#29183B] text-[#29183B] shadow-[2px_2px_0px_#29183B]'
                          : 'bg-[#FAF8F5] border-[#29183B]/20 text-[#7A7286]'
                      }`}
                    >
                      {unlocked ? (
                        <Icon className="w-5 h-5 stroke-[2.5]" />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider block ${
                          unlocked ? 'text-[#1EBF9A]' : 'text-[#7A7286]'
                        }`}
                      >
                        {achievement.category}
                      </span>
                      <h3 className="font-black text-sm sm:text-base text-[#29183B] truncate">
                        {achievement.title}
                      </h3>
                    </div>
                  </div>

                  {/* Recompensa XP */}
                  <span
                    className={`px-2 py-0.5 rounded-lg border text-[11px] font-black flex-shrink-0 flex items-center gap-1 ${
                      unlocked
                        ? 'bg-white border-[#1EBF9A] text-[#1EBF9A]'
                        : 'bg-[#FAF8F5] border-[#29183B]/20 text-[#7A7286]'
                    }`}
                  >
                    <Flame className="w-3 h-3 text-[#1EBF9A]" />
                    +{achievement.xp_reward} XP
                  </span>
                </div>

                {/* Descrição da Conquista */}
                <p className="text-xs text-[#554C62] font-medium leading-relaxed mb-3">
                  {achievement.description}
                </p>
              </div>

              {/* Rodapé: Barra de Progresso e Status */}
              <div className="pt-2.5 border-t border-[#29183B]/10">
                <div className="flex items-center justify-between text-xs font-black mb-1">
                  <span className={unlocked ? 'text-[#1EBF9A]' : 'text-[#7A7286]'}>
                    {unlocked
                      ? 'Desbloqueado!'
                      : achievement.condition_type === 'points_milestone'
                      ? `${achievement.current}/${achievement.target} XP`
                      : `${achievement.current}/${achievement.target} lições`}
                  </span>
                  <span className={unlocked ? 'text-[#1EBF9A]' : 'text-[#29183B]'}>
                    {achievement.pct}%
                  </span>
                </div>

                <div className="w-full h-1.5 bg-[#FAF8F5] rounded-full overflow-hidden border border-[#29183B]/15">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      unlocked ? 'bg-[#1EBF9A]' : 'bg-[#29183B]'
                    }`}
                    style={{ width: `${achievement.pct}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
