import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search, BookOpen, Calculator, ChevronDown, Check, X,
  GraduationCap, ChevronRight, CirclePlay, FileText, CircleHelp,
} from 'lucide-react'
import { mockLessons } from '../data/mockData'

const gradeOptions = [
  { value: 'all', label: 'Todos os anos (6º ao 9º)' },
  { value: '6ano', label: '6º Ano' },
  { value: '7ano', label: '7º Ano' },
  { value: '8ano', label: '8º Ano' },
  { value: '9ano', label: '9º Ano' },
]

export default function Biblioteca() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [subject, setSubject] = useState('all')
  const [grade, setGrade] = useState('all')
  const [openGrade, setOpenGrade] = useState(false)

  const gradeRef = useRef(null)

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    function handleClickOutside(e) {
      if (gradeRef.current && !gradeRef.current.contains(e.target)) {
        setOpenGrade(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Filtragem
  const filtered = mockLessons.filter((l) => {
    const matchSearch =
      !search ||
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      (l.description || '').toLowerCase().includes(search.toLowerCase()) ||
      l.topic.toLowerCase().includes(search.toLowerCase())
    const matchSubject = subject === 'all' || l.subject_name === subject
    const matchGrade = grade === 'all' || l.grade_level === grade
    return matchSearch && matchSubject && matchGrade
  })

  const currentGradeLabel =
    gradeOptions.find((o) => o.value === grade)?.label || 'Todos os anos'

  const totalPt = mockLessons.filter((l) => l.subject_name === 'Português').length
  const totalMat = mockLessons.filter((l) => l.subject_name === 'Matemática').length

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-8 text-[#29183B] font-sans selection:bg-[#1EBF9A]/30">
      {/* Header */}
      <div className="mb-5 sm:mb-8">
        <span className="text-[10px] sm:text-xs font-black text-[#1EBF9A] uppercase tracking-[0.15em] block">
          Fundamental II · 6º ao 9º Ano
        </span>
        <h1 className="text-xl sm:text-4xl font-black text-[#29183B] mt-0.5 tracking-tight">
          Biblioteca de Conteúdos
        </h1>
        <p className="text-xs sm:text-sm text-[#554C62] mt-0.5 sm:mt-1 font-medium">
          Encontre lições, videoaulas e materiais de apoio do Ensino Fundamental II
        </p>
      </div>

      {/* BARRA DE BUSCA E FILTROS RESPONSIVOS */}
      <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
        {/* Barra de Busca Neo-Brutalista */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7286]" />
          <input
            type="text"
            placeholder="Pesquisar por assunto ou título..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-9 py-3 sm:py-3.5 rounded-2xl border-2 sm:border-3 border-[#29183B] bg-white text-xs sm:text-sm font-medium text-[#29183B] placeholder:text-[#7A7286]/60 focus:outline-none focus:ring-2 focus:ring-[#1EBF9A] shadow-[3px_3px_0px_#29183B] transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7A7286] hover:text-[#29183B]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Linha de Filtros: Abas Deslizáveis + Dropdown de Ano */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-0.5">
          {/* Abas Deslizáveis no mobile sem quebra feia de linha */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5 -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              type="button"
              onClick={() => setSubject('all')}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap border-2 flex-shrink-0 ${
                subject === 'all'
                  ? 'bg-[#29183B] text-white border-[#29183B] shadow-[2px_2px_0px_#1EBF9A]'
                  : 'bg-white text-[#29183B] border-[#29183B] shadow-[2px_2px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
              }`}
            >
              Todas ({mockLessons.length})
            </button>

            <button
              type="button"
              onClick={() => setSubject('Português')}
              className={`flex items-center gap-1 px-3 sm:px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap border-2 flex-shrink-0 ${
                subject === 'Português'
                  ? 'bg-[#29183B] text-white border-[#29183B] shadow-[2px_2px_0px_#1EBF9A]'
                  : 'bg-white text-[#29183B] border-[#29183B] shadow-[2px_2px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#1EBF9A]" />
              <span>Português ({totalPt})</span>
            </button>

            <button
              type="button"
              onClick={() => setSubject('Matemática')}
              className={`flex items-center gap-1 px-3 sm:px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap border-2 flex-shrink-0 ${
                subject === 'Matemática'
                  ? 'bg-[#29183B] text-white border-[#29183B] shadow-[2px_2px_0px_#1EBF9A]'
                  : 'bg-white text-[#29183B] border-[#29183B] shadow-[2px_2px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-[#1EBF9A]" />
              <span>Matemática ({totalMat})</span>
            </button>
          </div>

          {/* Filtro por Ano Escolar */}
          <div className="flex items-center justify-between sm:justify-end gap-2">
            <div className="relative w-full sm:w-auto" ref={gradeRef}>
              <button
                type="button"
                onClick={() => setOpenGrade(!openGrade)}
                className={`w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2 rounded-xl border-2 text-xs font-bold transition-all ${
                  grade !== 'all'
                    ? 'bg-[#29183B] text-white border-[#29183B] shadow-[2px_2px_0px_#1EBF9A]'
                    : 'bg-white text-[#29183B] border-[#29183B] shadow-[2px_2px_0px_#29183B]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#1EBF9A]" />
                  <span>{currentGradeLabel}</span>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openGrade ? 'rotate-180' : ''}`} />
              </button>

              {openGrade && (
                <div className="absolute left-0 sm:left-auto sm:right-0 top-full mt-1.5 w-full sm:w-60 bg-white rounded-2xl border-2 border-[#29183B] shadow-[5px_5px_0px_#29183B] py-1.5 z-30 animate-in fade-in zoom-in-95 duration-100">
                  {gradeOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setGrade(opt.value)
                        setOpenGrade(false)
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-bold flex items-center justify-between hover:bg-[#FAF8F5] transition-colors ${
                        grade === opt.value
                          ? 'text-[#1EBF9A] bg-[#29183B] text-white hover:bg-[#29183B]'
                          : 'text-[#29183B]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {grade === opt.value && <Check className="w-3.5 h-3.5 text-[#1EBF9A]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Limpar Filtros */}
            {(subject !== 'all' || grade !== 'all' || search) && (
              <button
                onClick={() => {
                  setSubject('all')
                  setGrade('all')
                  setSearch('')
                }}
                className="text-xs font-bold text-[#7A7286] hover:text-[#29183B] px-2 py-1 underline whitespace-nowrap flex-shrink-0"
              >
                Limpar
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quantidade de Lições */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <p className="text-xs text-[#7A7286] font-bold">
          Exibindo {filtered.length} {filtered.length === 1 ? 'conteúdo' : 'conteúdos'}
        </p>
      </div>

      {/* GRID DE CARDS COM DESIGN RESPONSIVO */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 sm:py-16 bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[4px_4px_0px_#29183B]">
          <BookOpen className="w-10 h-10 sm:w-12 sm:h-12 text-[#7A7286] mx-auto mb-3" />
          <p className="text-[#29183B] font-black text-sm sm:text-base">Nenhuma lição encontrada.</p>
          <p className="text-xs text-[#7A7286] mt-1 font-medium">Tente alterar os termos de busca ou selecionar outro ano escolar.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
          {filtered.map((lesson) => {
            const isPt = lesson.subject_name === 'Português'

            return (
              <div
                key={lesson.id}
                onClick={() => navigate(`/licao/${lesson.id}`)}
                className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 sm:border-3 border-[#29183B] bg-white cursor-pointer hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all shadow-[3px_3px_0px_#29183B] sm:shadow-[5px_5px_0px_#29183B] flex flex-col justify-between group"
              >
                {/* Topo do Card: Disciplina e Ano Escolar */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg border ${
                        isPt
                          ? 'bg-[#E8F9F5] text-[#1EBF9A] border-[#1EBF9A]/30'
                          : 'bg-[#FAF8F5] text-[#29183B] border-[#29183B]/20'
                      }`}
                    >
                      {isPt ? <BookOpen className="w-3 h-3" /> : <Calculator className="w-3 h-3" />}
                      <span>{lesson.subject_name}</span>
                    </span>

                    <span className="text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-lg bg-white border border-[#29183B]/30 text-[#29183B] shadow-[1px_1px_0px_#29183B]">
                      {lesson.grade_name || '6º Ano'}
                    </span>
                  </div>

                  {/* Título da Lição */}
                  <h3 className="font-black text-sm sm:text-lg text-[#29183B] group-hover:text-[#1EBF9A] transition-colors leading-snug mb-1.5">
                    {lesson.title}
                  </h3>

                  {/* Descrição */}
                  {lesson.description && (
                    <p className="text-xs text-[#554C62] line-clamp-2 mb-3 sm:mb-4 font-medium leading-relaxed">
                      {lesson.description}
                    </p>
                  )}
                </div>

                {/* Rodapé do Card */}
                <div className="pt-3 sm:pt-4 border-t border-[#29183B]/10 flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 rounded-lg bg-[#29183B] text-[#1EBF9A] flex items-center justify-center text-[10px] font-black flex-shrink-0">
                      {lesson.teacher_name
                        ? lesson.teacher_name.replace('Prof.ª ', '').replace('Prof. ', '').charAt(0)
                        : 'P'}
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold text-[#554C62] truncate">
                      {lesson.teacher_name || lesson.topic}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                    <span className="text-[10px] sm:text-[11px] font-black text-[#29183B] bg-[#FAF8F5] px-1.5 sm:px-2 py-0.5 rounded-md border border-[#29183B]/15">
                      +{lesson.points_reward} XP
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7A7286] group-hover:text-[#1EBF9A] group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
