import { useState } from 'react'
import {
  Crown, Trophy, Medal, Shield, Flame, Clock, TrendingUp,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { mockRanking } from '../data/mockData'

const leagues = [
  { id: 'diamante', label: 'Diamante', icon: Crown, color: 'text-cyan-400' },
  { id: 'ouro', label: 'Ouro', icon: Trophy, color: 'text-amber-400' },
  { id: 'prata', label: 'Prata', icon: Medal, color: 'text-slate-300' },
  { id: 'bronze', label: 'Bronze', icon: Shield, color: 'text-amber-600' },
]

export default function Ranking() {
  const { profile } = useApp()
  const [league, setLeague] = useState(profile?.current_league || 'prata')

  // Jogadores da liga selecionada ordenados por pontos
  const players = mockRanking
    .filter((p) => p.current_league === league)
    .sort((a, b) => (b.total_points || 0) - (a.total_points || 0))

  // Identificar posição do usuário logado
  const myPos = players.findIndex((p) => p.full_name === 'Você') + 1
  const me = players.find((p) => p.full_name === 'Você')

  // Top 3 do pódio
  const top1 = players[0]
  const top2 = players[1]
  const top3 = players[2]

  const activeLeagueObj = leagues.find((l) => l.id === league) || leagues[2]

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-4 sm:py-8 pb-24 md:pb-12 text-[#29183B] font-sans selection:bg-[#1EBF9A]/30">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4 sm:mb-8">
        <div>
          <span className="text-[10px] sm:text-xs font-black text-[#1EBF9A] uppercase tracking-[0.15em] block">
            Temporada Semanal
          </span>
          <h1 className="text-xl sm:text-4xl font-black text-[#29183B] mt-0.5 tracking-tight">
            Ranking da Liga
          </h1>
          <p className="text-xs sm:text-sm text-[#554C62] mt-0.5 font-medium">
            Acumule pontos nas lições para subir de divisão
          </p>
        </div>

        {/* Cronômetro da Liga */}
        <div className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border-2 border-[#29183B] shadow-[2px_2px_0px_#29183B] self-start sm:self-auto text-[11px] sm:text-xs font-black text-[#29183B]">
          <Clock className="w-3.5 h-3.5 text-[#1EBF9A]" />
          <span>Encerra em 3d 14h</span>
        </div>
      </div>

      {/* SELETOR DE LIGAS RESPONSIVO (COMPACTO NO MOBILE) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8">
        {leagues.map((l) => {
          const Icon = l.icon
          const isActive = league === l.id
          const count = mockRanking.filter((p) => p.current_league === l.id).length

          return (
            <button
              key={l.id}
              type="button"
              onClick={() => setLeague(l.id)}
              className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border-2 sm:border-3 text-left transition-all flex items-center justify-between gap-2 ${
                isActive
                  ? 'bg-[#29183B] text-white border-[#29183B] shadow-[3px_3px_0px_#1EBF9A] scale-[1.01]'
                  : 'bg-white text-[#29183B] border-[#29183B] shadow-[2px_2px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <div
                  className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl border flex items-center justify-center flex-shrink-0 ${
                    isActive ? 'bg-white/10 border-white/20' : 'bg-[#FAF8F5] border-[#29183B]/20'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${l.color}`} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-xs sm:text-sm tracking-tight truncate">{l.label}</h3>
                  <span className={`text-[9px] sm:text-[10px] font-bold block truncate ${isActive ? 'text-white/60' : 'text-[#7A7286]'}`}>
                    {count} alunos
                  </span>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* PÓDIO INTERATIVO ADAPTADO PARA MOBILE */}
      {players.length >= 3 && (
        <div className="bg-white rounded-2xl sm:rounded-3xl border-2 sm:border-3 border-[#29183B] p-4 sm:p-8 shadow-[4px_4px_0px_#29183B] sm:shadow-[6px_6px_0px_#29183B] mb-6 sm:mb-8">
          <div className="flex items-center justify-between pb-3 sm:pb-4 mb-4 sm:mb-6 border-b-2 border-[#29183B]/10">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-[#1EBF9A]" />
              <h2 className="text-xs sm:text-lg font-black text-[#29183B]">
                Pódio · Liga {activeLeagueObj.label}
              </h2>
            </div>
            <span className="text-[9px] sm:text-[11px] font-black uppercase text-[#1EBF9A] bg-[#E8F9F5] px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-[#1EBF9A]/30">
              Promoção
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-4 items-end pt-4 sm:pt-12">
            {/* 2º LUGAR (Esquerda) */}
            {top2 && (
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-1.5 sm:mb-3">
                  <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white border-2 sm:border-3 border-[#29183B] text-[#29183B] flex items-center justify-center font-black text-xs sm:text-xl shadow-[2px_2px_0px_#29183B]">
                    {top2.full_name.charAt(0)}
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-200 border-2 border-[#29183B] text-[#29183B] text-[10px] sm:text-[11px] font-black flex items-center justify-center">
                    2
                  </span>
                </div>

                <h4 className="font-black text-[11px] sm:text-sm text-[#29183B] truncate max-w-full">
                  {top2.full_name === 'Você' ? (profile?.full_name || 'Você') : top2.full_name}
                </h4>
                <p className="text-[9px] sm:text-[10px] text-[#7A7286] font-semibold truncate max-w-full mb-1.5">
                  {top2.school_name}
                </p>

                {/* Pedestal 2º Lugar */}
                <div className="w-full bg-[#FAF8F5] rounded-t-xl sm:rounded-t-2xl border-2 sm:border-3 border-[#29183B] p-2 sm:p-4 h-16 sm:h-32 flex flex-col justify-center items-center shadow-[2px_0px_0px_#29183B]">
                  <span className="text-xs sm:text-xl font-black text-[#29183B]">
                    {top2.total_points}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-[#1EBF9A]">XP</span>
                </div>
              </div>
            )}

            {/* 1º LUGAR (Centro - Destaque Máximo) */}
            {top1 && (
              <div className="flex flex-col items-center text-center -mt-3 sm:-mt-6">
                {/* Coroa do Campeão */}
                <Crown className="w-5 h-5 sm:w-8 sm:h-8 text-amber-400 animate-bounce mb-0.5 drop-shadow" />

                <div className="relative mb-1.5 sm:mb-3">
                  <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-[#29183B] border-2 sm:border-3 border-[#29183B] text-[#1EBF9A] flex items-center justify-center font-black text-sm sm:text-2xl shadow-[3px_3px_0px_#1EBF9A]">
                    {top1.full_name.charAt(0)}
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-amber-400 border-2 border-[#29183B] text-[#29183B] text-[10px] sm:text-xs font-black flex items-center justify-center">
                    1
                  </span>
                </div>

                <h4 className="font-black text-xs sm:text-base text-[#29183B] truncate max-w-full">
                  {top1.full_name === 'Você' ? (profile?.full_name || 'Você') : top1.full_name}
                </h4>
                <p className="text-[9px] sm:text-[10px] text-[#7A7286] font-semibold truncate max-w-full mb-1.5">
                  {top1.school_name}
                </p>

                {/* Pedestal 1º Lugar */}
                <div className="w-full bg-[#29183B] text-white rounded-t-xl sm:rounded-t-2xl border-2 sm:border-3 border-[#29183B] p-2 sm:p-4 h-22 sm:h-44 flex flex-col justify-center items-center shadow-[3px_0px_0px_#1EBF9A]">
                  <span className="text-sm sm:text-2xl font-black text-white">
                    {top1.total_points}
                  </span>
                  <span className="text-[8px] sm:text-[10px] font-bold text-[#1EBF9A]">LÍDER</span>
                </div>
              </div>
            )}

            {/* 3º LUGAR (Direita) */}
            {top3 && (
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-1.5 sm:mb-3">
                  <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white border-2 sm:border-3 border-[#29183B] text-[#29183B] flex items-center justify-center font-black text-xs sm:text-xl shadow-[2px_2px_0px_#29183B]">
                    {top3.full_name.charAt(0)}
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-600 text-white border-2 border-[#29183B] text-[10px] sm:text-[11px] font-black flex items-center justify-center">
                    3
                  </span>
                </div>

                <h4 className="font-black text-[11px] sm:text-sm text-[#29183B] truncate max-w-full">
                  {top3.full_name === 'Você' ? (profile?.full_name || 'Você') : top3.full_name}
                </h4>
                <p className="text-[9px] sm:text-[10px] text-[#7A7286] font-semibold truncate max-w-full mb-1.5">
                  {top3.school_name}
                </p>

                {/* Pedestal 3º Lugar */}
                <div className="w-full bg-[#FAF8F5] rounded-t-xl sm:rounded-t-2xl border-2 sm:border-3 border-[#29183B] p-2 sm:p-4 h-14 sm:h-28 flex flex-col justify-center items-center shadow-[2px_0px_0px_#29183B]">
                  <span className="text-xs sm:text-xl font-black text-[#29183B]">
                    {top3.total_points}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-[#1EBF9A]">XP</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CARD: SUA POSIÇÃO NA LIGA ATUAL */}
      {me && myPos > 0 && (
        <div className="bg-[#29183B] text-white rounded-2xl sm:rounded-3xl border-2 sm:border-3 border-[#29183B] p-4 sm:p-6 mb-6 sm:mb-8 shadow-[4px_4px_0px_#1EBF9A] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#1EBF9A] text-[#29183B] border-2 border-[#1EBF9A] flex items-center justify-center font-black text-base sm:text-xl flex-shrink-0 shadow-[2px_2px_0px_#FAF8F5]">
              #{myPos}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[9px] sm:text-xs font-black uppercase tracking-wider text-[#1EBF9A]">
                  Sua Posição
                </span>
                {myPos <= 3 && (
                  <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold bg-[#1EBF9A]/20 text-[#1EBF9A] px-1.5 py-0.2 rounded-md">
                    <TrendingUp className="w-2.5 h-2.5" />
                    Subida
                  </span>
                )}
              </div>
              <h3 className="font-extrabold text-sm sm:text-lg text-white truncate">
                {profile?.full_name || me.full_name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
            <Flame className="w-4 h-4 text-[#1EBF9A]" />
            <span className="text-base sm:text-2xl font-black text-white">
              {profile?.total_points || me.total_points || 0}
            </span>
            <span className="text-[10px] sm:text-xs font-bold text-[#1EBF9A]">XP</span>
          </div>
        </div>
      )}

      {/* TABELA / LISTA COMPLETA DE CLASSIFICAÇÃO */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border-2 sm:border-3 border-[#29183B] p-4 sm:p-8 shadow-[4px_4px_0px_#29183B] sm:shadow-[6px_6px_0px_#29183B]">
        <div className="flex items-center justify-between pb-3 sm:pb-4 mb-3 sm:mb-4 border-b-2 border-[#29183B]/10">
          <h3 className="text-sm sm:text-lg font-black text-[#29183B]">
            Tabela de Classificação
          </h3>
          <span className="text-[11px] sm:text-xs font-bold text-[#7A7286]">
            {players.length} participantes
          </span>
        </div>

        <div className="space-y-2">
          {players.map((player, idx) => {
            const pos = idx + 1
            const isMe = player.full_name === 'Você'
            const displayName = isMe ? (profile?.full_name || 'Você') : player.full_name

            return (
              <div
                key={player.id}
                className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all flex items-center justify-between gap-2.5 ${
                  isMe
                    ? 'bg-[#29183B] text-white border-[#29183B] shadow-[3px_3px_0px_#1EBF9A]'
                    : 'bg-[#FAF8F5] border-[#29183B]/20 text-[#29183B]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Número da Posição */}
                  <div
                    className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl border-2 flex items-center justify-center font-black text-[11px] sm:text-xs flex-shrink-0 ${
                      pos === 1
                        ? 'bg-amber-400 border-[#29183B] text-[#29183B]'
                        : pos === 2
                        ? 'bg-slate-200 border-[#29183B] text-[#29183B]'
                        : pos === 3
                        ? 'bg-amber-600 border-[#29183B] text-white'
                        : isMe
                        ? 'bg-white/10 border-white/20 text-white'
                        : 'bg-white border-[#29183B]/20 text-[#7A7286]'
                    }`}
                  >
                    #{pos}
                  </div>

                  {/* Nome e Escola */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-extrabold text-xs sm:text-sm truncate">
                        {displayName}
                      </h4>
                      {isMe && (
                        <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-[#1EBF9A] text-[#29183B]">
                          VOCÊ
                        </span>
                      )}
                    </div>
                    <p className={`text-[10px] sm:text-[11px] font-medium truncate ${isMe ? 'text-white/70' : 'text-[#7A7286]'}`}>
                      {player.grade_level ? `${player.grade_level.replace('ano', 'º ano')} · ` : ''}
                      {player.school_name}
                    </p>
                  </div>
                </div>

                {/* Pontuação */}
                <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
                  <Flame className="w-3.5 h-3.5 text-[#1EBF9A]" />
                  <span className="font-black text-xs sm:text-base">
                    {isMe ? (profile?.total_points || player.total_points) : player.total_points}
                  </span>
                  <span className={`text-[10px] sm:text-[11px] font-bold ${isMe ? 'text-[#1EBF9A]' : 'text-[#7A7286]'}`}>
                    XP
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
