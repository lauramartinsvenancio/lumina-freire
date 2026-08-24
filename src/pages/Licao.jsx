import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, CirclePlay, FileText, CircleHelp, ChevronRight,
  CircleCheck, CircleX, Award, Loader, Calendar, Clock,
  Download, BookOpen, Sparkles,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { mockLessons } from '../data/mockData'

const tabs = [
  { id: 'video', label: 'Videoaula', icon: CirclePlay },
  { id: 'material', label: 'Material', icon: FileText },
  { id: 'quiz', label: 'Quiz', icon: CircleHelp },
]

function extractYouTubeId(url) {
  if (!url) return null
  const match = url.match(/(?:v=|\/embed\/|youtu\.be\/|\/v\/|\/e\/|watch\?v=|\&v=)([a-zA-Z0-9_-]{11})/)
  return match ? match[1] : null
}

function Markdown({ children }) {
  if (!children) return null
  const html = children
    .replace(/## (.+)/g, '<h2 class="text-base sm:text-lg font-black text-[#29183B] mt-5 mb-2">$1</h2>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-[#29183B]">$1</strong>')
    .replace(/\n\n/g, '</p><p class="mb-3">')
    .replace(/\n/g, '<br/>')
  return (
    <div
      className="text-xs sm:text-sm text-[#554C62] leading-relaxed"
      dangerouslySetInnerHTML={{ __html: `<p class="mb-3">${html}</p>` }}
    />
  )
}

export default function Licao() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { completedLessons, completeLesson } = useApp()
  const [activeTab, setActiveTab] = useState('video')
  const [answers, setAnswers] = useState({})
  const [quizDone, setQuizDone] = useState(false)
  const [score, setScore] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const lesson = mockLessons.find((l) => l.id === id)
  if (!lesson) {
    return (
      <div className="flex items-center justify-center h-96 text-[#7A7286]">
        Lição não encontrada.
      </div>
    )
  }

  const youtubeId = extractYouTubeId(lesson.video_url)
  const attachments = lesson.attachments || []

  const handleAnswer = (qIndex, optIndex) => {
    if (quizDone) return
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }))
  }

  const handleSubmitQuiz = async () => {
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 600))
    const total = lesson.quiz_questions.length
    const correct = lesson.quiz_questions.filter(
      (q, i) => answers[i] === q.correct_index
    ).length
    const pct = Math.round((correct / total) * 100)
    setScore(pct)
    setQuizDone(true)
    if (!completedLessons.includes(lesson.id)) {
      const pts = Math.round((pct / 100) * (lesson.points_reward || 50))
      completeLesson(lesson.id, pts)
    }
    setSubmitting(false)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-12 text-[#29183B] font-sans selection:bg-[#1EBF9A]/30">
      {/* Back button */}
      <Link
        to="/trilha"
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#554C62] hover:text-[#29183B] mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 text-[#1EBF9A]" />
        Voltar para a trilha
      </Link>

      {/* Header da Lição */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-black text-[#1EBF9A] uppercase tracking-[0.15em]">
            {lesson.subject_name}
          </span>
          <span className="text-xs text-[#7A7286] font-bold">·</span>
          <span className="text-xs text-[#7A7286] font-bold">
            {lesson.session_title || 'Sessão 1'}
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-[#29183B] tracking-tight">
          {lesson.title}
        </h1>
        {lesson.description && (
          <p className="text-xs sm:text-base text-[#554C62] mt-1.5 font-medium leading-relaxed">
            {lesson.description}
          </p>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b-2 border-[#29183B]/10 pb-3 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-[#29183B] text-white border-[#29183B] shadow-[2px_2px_0px_#1EBF9A]'
                  : 'bg-white text-[#29183B] border-[#29183B] shadow-[2px_2px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
              }`}
            >
              <Icon className="w-4 h-4 text-[#1EBF9A]" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* VIDEO TAB */}
      {activeTab === 'video' && (
        <div className="space-y-5">
          {/* Player Container */}
          {youtubeId ? (
            <div className="space-y-2">
              <div className="aspect-video rounded-3xl overflow-hidden bg-black border-3 border-[#29183B] shadow-[6px_6px_0px_#29183B]">
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeId}?rel=0&playsinline=1&modestbranding=1`}
                  title={lesson.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  allowFullScreen
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ) : (
            <div className="aspect-video rounded-3xl border-3 border-[#29183B] bg-white flex flex-col items-center justify-center text-center p-8 shadow-[4px_4px_0px_#29183B]">
              <CirclePlay className="w-12 h-12 text-[#7A7286] mb-3" />
              <p className="text-[#29183B] font-bold text-sm">Videoaula em breve.</p>
              <p className="text-xs text-[#7A7286] mt-1 font-medium">
                Esta lição ainda não tem vídeo disponível.
              </p>
            </div>
          )}

          {/* METADADOS DO VÍDEO (PROFESSOR & DATA DE PUBLICAÇÃO) */}
          <div className="bg-white rounded-2xl border-2 border-[#29183B] p-4 sm:p-5 shadow-[4px_4px_0px_#29183B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Informações do Professor */}
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#29183B] text-[#1EBF9A] border-2 border-[#29183B] flex items-center justify-center font-black text-sm flex-shrink-0">
                {lesson.teacher_name
                  ? lesson.teacher_name.replace('Prof.ª ', '').replace('Prof. ', '').charAt(0)
                  : 'P'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-[11px] font-black uppercase text-[#1EBF9A] tracking-wider">
                    Professor(a)
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#29183B]">
                  {lesson.teacher_name || 'Professor Especialista'}
                </h3>
                <p className="text-xs text-[#7A7286] font-medium">
                  {lesson.teacher_role || 'Corpo Docente Lumina Freire'}
                </p>
              </div>
            </div>

            {/* Informações de Publicação e Duração */}
            <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs font-semibold text-[#554C62] pt-3 sm:pt-0 border-t sm:border-t-0 border-[#29183B]/10">
              <div className="flex items-center gap-1.5 bg-[#FAF8F5] px-2.5 py-1 rounded-lg border border-[#29183B]/15">
                <Calendar className="w-3.5 h-3.5 text-[#1EBF9A]" />
                <span>Publicado em {lesson.published_at || '14 de fev. de 2024'}</span>
              </div>
              {lesson.duration && (
                <div className="flex items-center gap-1.5 bg-[#FAF8F5] px-2.5 py-1 rounded-lg border border-[#29183B]/15">
                  <Clock className="w-3.5 h-3.5 text-[#1EBF9A]" />
                  <span>Duração: {lesson.duration}</span>
                </div>
              )}
            </div>
          </div>

          {/* Barra de Navegação Inferior */}
          <div className="flex justify-between items-center pt-2">
            <span className="text-xs text-[#7A7286] font-bold">
              Tópico: <span className="text-[#29183B]">{lesson.topic}</span>
            </span>
            <button
              onClick={() => setActiveTab('material')}
              className="text-xs sm:text-sm font-bold text-[#1EBF9A] hover:underline flex items-center gap-1"
            >
              Ver material de apoio
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MATERIAL TAB */}
      {activeTab === 'material' && (
        <div className="space-y-6">
          {/* 1. DOCUMENTOS E SLIDES ANEXADOS PELO PROFESSOR */}
          <div className="bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[6px_6px_0px_#29183B]">
            <div className="flex items-center justify-between pb-4 mb-5 border-b-2 border-[#29183B]/10">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border-2 border-[#29183B] flex items-center justify-center text-[#29183B]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-[#1EBF9A] tracking-wider block">
                    Documentos e Slides da Aula
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-[#29183B]">
                    Materiais Anexados pelo Professor
                  </h3>
                </div>
              </div>
              <span className="text-xs font-bold text-[#7A7286]">
                {attachments.length} {attachments.length === 1 ? 'arquivo' : 'arquivos'}
              </span>
            </div>

            {attachments.length === 0 ? (
              <p className="text-xs text-[#7A7286] font-medium text-center py-4">
                Nenhum arquivo adicional anexado a esta lição.
              </p>
            ) : (
              <div className="space-y-3">
                {attachments.map((file) => (
                  <div
                    key={file.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border-2 border-[#29183B] bg-[#FAF8F5] shadow-[3px_3px_0px_#29183B] hover:bg-white transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center font-black text-xs flex-shrink-0 ${
                          file.type === 'pdf'
                            ? 'bg-red-50 text-red-600 border-red-200'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}
                      >
                        {file.type.toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-extrabold text-xs sm:text-sm text-[#29183B] truncate">
                          {file.title}
                        </h4>
                        <p className="text-[11px] text-[#7A7286] font-medium">
                          {file.size} · {file.pages ? `${file.pages} páginas` : `${file.slides_count} slides`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center self-end sm:self-auto flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          const textContent = `# ${file.title}\nProfessor(a): ${lesson.teacher_name || 'Lumina Freire'}\nDisciplina: ${lesson.subject_name}\n\n${lesson.support_material || ''}`
                          const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' })
                          const url = URL.createObjectURL(blob)
                          const link = document.createElement('a')
                          link.href = url
                          link.download = file.title.endsWith('.pdf') ? file.title.replace('.pdf', '.txt') : `${file.title}.txt`
                          document.body.appendChild(link)
                          link.click()
                          document.body.removeChild(link)
                          URL.revokeObjectURL(url)
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#29183B] text-white border-2 border-[#29183B] text-xs font-black shadow-[2px_2px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-[#1EBF9A]" />
                        <span>Baixar Arquivo</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. RESUMO TEÓRICO DO PROFESSOR */}
          {lesson.support_material && (
            <div className="bg-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 shadow-[5px_5px_0px_#29183B]">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-[#29183B]/10">
                <FileText className="w-5 h-5 text-[#1EBF9A]" />
                <h3 className="text-base sm:text-lg font-black text-[#29183B]">
                  Resumo Teórico do Professor
                </h3>
              </div>
              <Markdown>{lesson.support_material}</Markdown>
            </div>
          )}

          {/* Navegação Inferior */}
          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => setActiveTab('video')}
              className="text-xs sm:text-sm font-bold text-[#7A7286] hover:text-[#29183B] flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao vídeo
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className="text-xs sm:text-sm font-bold text-[#1EBF9A] hover:underline flex items-center gap-1 cursor-pointer"
            >
              Fazer o Quiz da Lição
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* QUIZ TAB */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          {lesson.quiz_questions && lesson.quiz_questions.length > 0 ? (
            <>
              {/* Lista de Questões */}
              <div className="space-y-6">
                {lesson.quiz_questions.map((q, qIndex) => {
                  const optionLetters = ['A', 'B', 'C', 'D']
                  const isAnswered = answers[qIndex] !== undefined

                  return (
                    <div
                      key={qIndex}
                      className="bg-white rounded-3xl border-3 border-[#29183B] p-5 sm:p-8 shadow-[5px_5px_0px_#29183B]"
                    >
                      {/* Cabeçalho da Questão */}
                      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-[#29183B]/10">
                        <span className="text-[11px] font-black uppercase tracking-wider text-[#1EBF9A] bg-[#E8F9F5] px-3 py-1 rounded-full border border-[#1EBF9A]/30">
                          Questão {qIndex + 1} de {lesson.quiz_questions.length}
                        </span>

                        <span className="text-[11px] font-bold text-[#7A7286] bg-[#FAF8F5] px-2.5 py-0.5 rounded-lg border border-[#29183B]/15">
                          +{Math.round(lesson.points_reward / lesson.quiz_questions.length)} XP
                        </span>
                      </div>

                      {/* Enunciado */}
                      <p className="font-extrabold text-base sm:text-lg text-[#29183B] mb-6 leading-snug">
                        {q.question}
                      </p>

                      {/* Alternativas */}
                      <div className="space-y-3">
                        {q.options.map((opt, optIndex) => {
                          const isSelected = answers[qIndex] === optIndex
                          const isCorrect = optIndex === q.correct_index
                          const showResult = quizDone

                          let cardStyle = 'border-[#29183B] bg-white text-[#29183B] shadow-[2px_2px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
                          let letterStyle = 'bg-[#FAF8F5] border-[#29183B]/30 text-[#29183B]'

                          if (showResult) {
                            if (isCorrect) {
                              cardStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold shadow-[2px_2px_0px_#059669]'
                              letterStyle = 'bg-emerald-600 border-emerald-700 text-white'
                            } else if (isSelected && !isCorrect) {
                              cardStyle = 'border-red-500 bg-red-50 text-red-950 font-bold shadow-[2px_2px_0px_#dc2626]'
                              letterStyle = 'bg-red-500 border-red-600 text-white'
                            } else {
                              cardStyle = 'border-[#29183B]/20 bg-[#FAF8F5] opacity-50 text-[#7A7286]'
                              letterStyle = 'bg-white border-[#29183B]/15 text-[#7A7286]'
                            }
                          } else if (isSelected) {
                            cardStyle = 'border-[#29183B] bg-[#29183B] text-white shadow-[3px_3px_0px_#1EBF9A] scale-[1.01]'
                            letterStyle = 'bg-[#1EBF9A] border-[#1EBF9A] text-[#29183B]'
                          }

                          return (
                            <button
                              key={optIndex}
                              type="button"
                              onClick={() => handleAnswer(qIndex, optIndex)}
                              disabled={quizDone}
                              className={`w-full text-left p-4 sm:p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3.5 group cursor-pointer ${cardStyle}`}
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                <div
                                  className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center font-black text-xs flex-shrink-0 transition-colors ${letterStyle}`}
                                >
                                  {optionLetters[optIndex] || optIndex + 1}
                                </div>
                                <span className="text-xs sm:text-sm font-semibold leading-relaxed">
                                  {opt}
                                </span>
                              </div>

                              {showResult && isCorrect && (
                                <CircleCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                              )}
                              {showResult && isSelected && !isCorrect && (
                                <CircleX className="w-5 h-5 text-red-500 flex-shrink-0" />
                              )}
                            </button>
                          )
                        })}
                      </div>

                      {/* Explicação Pedagógica (quando finalizado) */}
                      {quizDone && q.explanation && (
                        <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border-2 border-[#29183B]/20 text-xs sm:text-sm text-[#554C62] leading-relaxed">
                          <strong className="font-extrabold text-[#29183B] block mb-1">
                            Gabarito & Explicação:
                          </strong>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Botão de Enviar Quiz ou Card de Conclusão */}
              {!quizDone ? (
                <div className="bg-white rounded-3xl border-3 border-[#29183B] p-5 sm:p-6 shadow-[5px_5px_0px_#29183B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-black text-sm sm:text-base text-[#29183B]">
                      Pronto para enviar suas respostas?
                    </h4>
                    <p className="text-xs text-[#7A7286] font-medium">
                      {Object.keys(answers).length < lesson.quiz_questions.length
                        ? `Você respondeu ${Object.keys(answers).length} de ${lesson.quiz_questions.length} questões.`
                        : 'Todas as questões foram respondidas!'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    disabled={
                      submitting ||
                      Object.keys(answers).length < lesson.quiz_questions.length
                    }
                    className="px-8 py-4 bg-[#29183B] text-white font-black text-sm sm:text-base rounded-2xl border-3 border-[#29183B] shadow-[4px_4px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all disabled:opacity-40 flex items-center justify-center gap-2 flex-shrink-0 cursor-pointer"
                  >
                    {submitting ? <Loader className="w-5 h-5 animate-spin" /> : null}
                    {submitting ? 'Verificando respostas...' : 'Finalizar Quiz e Ganhar Pontos'}
                  </button>
                </div>
              ) : (
                <div className="bg-[#29183B] text-white rounded-3xl border-3 border-[#29183B] p-6 sm:p-8 text-center shadow-[6px_6px_0px_#1EBF9A]">
                  <Award className="w-14 h-14 text-[#1EBF9A] mx-auto mb-3" />
                  <h3 className="text-2xl sm:text-3xl font-black mb-1">
                    Quiz Concluído com Sucesso!
                  </h3>
                  <p className="text-sm text-white/80 font-medium mb-6">
                    Você acertou {score}% das questões e garantiu seus pontos para a Trilha e Ranking.
                  </p>
                  <button
                    onClick={() => navigate('/trilha')}
                    className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1EBF9A] text-[#29183B] font-black rounded-2xl border-2 border-[#1EBF9A] shadow-[4px_4px_0px_#FAF8F5] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all text-sm cursor-pointer"
                  >
                    <span>Continuar na Trilha de Estudos</span>
                    <ChevronRight className="w-4 h-4 text-[#29183B]" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border-3 border-[#29183B] shadow-[4px_4px_0px_#29183B]">
              <CircleHelp className="w-10 h-10 text-[#7A7286] mx-auto mb-3" />
              <p className="text-[#554C62] font-medium text-sm">Quiz em breve.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
