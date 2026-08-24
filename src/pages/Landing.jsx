import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, CheckCircle2, Trophy, PlayCircle, Award, Flame,
  Brain, ShieldCheck, ChevronLeft, ChevronRight, Zap,
} from 'lucide-react'
import { Logo } from '../components/Logo'

const carouselSteps = [
  {
    num: '01',
    title: 'Entre na plataforma',
    description: 'Acesse gratuitamente com sua conta Gov.br ou crie uma conta direta em segundos.',
    tag: 'Acesso Rápido',
    icon: ShieldCheck,
  },
  {
    num: '02',
    title: 'Faça o teste de nível',
    description: 'Um teste rápido de 5 minutos identifica o que você já sabe e o que precisa reforçar.',
    tag: 'Diagnóstico',
    icon: Brain,
  },
  {
    num: '03',
    title: 'Siga sua trilha personalizada',
    description: 'Videoaulas curtas, resumos ilustrados e exercícios no nível exato para você.',
    tag: 'Estudo Ativo',
    icon: PlayCircle,
  },
  {
    num: '04',
    title: 'Ganhe XP e suba de Liga',
    description: 'Acumule pontos a cada acerto, dispute o topo do ranking semanal e desbloqueie medalhas.',
    tag: 'Gamificação',
    icon: Trophy,
  },
]

export default function Landing() {
  const [currentStep, setCurrentStep] = useState(0)
  const touchStartX = useRef(null)
  const touchEndX = useRef(null)

  const nextSlide = () => {
    setCurrentStep((prev) => (prev + 1) % carouselSteps.length)
  }

  const prevSlide = () => {
    setCurrentStep((prev) => (prev - 1 + carouselSteps.length) % carouselSteps.length)
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return
    const diff = touchStartX.current - touchEndX.current
    if (diff > 50) {
      nextSlide()
    } else if (diff < -50) {
      prevSlide()
    }
    touchStartX.current = null
    touchEndX.current = null
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29183B] font-sans antialiased selection:bg-[#1EBF9A]/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b-2 border-[#29183B]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 sm:h-24 flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <div className="flex items-center gap-3 sm:gap-6">
            <Link
              to="/login"
              className="text-sm sm:text-lg font-bold text-[#29183B] hover:text-[#1EBF9A] transition-colors"
            >
              Entrar
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-4 py-2.5 sm:px-6 sm:py-3 bg-[#29183B] text-white text-xs sm:text-base font-bold rounded-2xl border-2 border-[#29183B] shadow-[3px_3px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              Começar agora
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-16 text-center">
        {/* Mascote Hero */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <img
            src="/logo.png"
            alt="Lumina"
            className="w-24 h-24 sm:w-36 sm:h-36 rounded-full border-3 sm:border-4 border-[#29183B] shadow-[5px_5px_0px_#1EBF9A] object-cover hover:scale-105 transition-transform duration-200"
          />
        </div>

        {/* Título Principal */}
        <h1 className="text-3xl sm:text-6xl lg:text-7xl font-black text-[#29183B] tracking-tight leading-[1.15] mb-5 sm:mb-6">
          Estudar com <span className="text-[#1EBF9A]">sentido</span>,<br />
          aprender com liberdade.
        </h1>

        {/* Subtítulo */}
        <p className="text-base sm:text-2xl text-[#554C62] max-w-2xl mx-auto leading-relaxed font-medium mb-8 sm:mb-10">
          A plataforma de estudos que transforma conteúdos do 6º ao 9º ano em uma trilha personalizada e envolvente.
        </p>

        {/* Botões de Ação */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-14 sm:mb-16">
          <Link
            to="/register"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 sm:px-8 sm:py-4 bg-[#29183B] text-white font-extrabold text-base sm:text-lg rounded-2xl border-2 border-[#29183B] shadow-[4px_4px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
          >
            Criar minha trilha
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/planos"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 sm:px-8 sm:py-4 bg-white text-[#29183B] font-bold text-base sm:text-lg rounded-2xl border-2 border-[#29183B] shadow-[4px_4px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
          >
            Ver todos os planos
          </Link>
        </div>

        {/* Preview da Experiência (Simulação Visual da Trilha) */}
        <div className="bg-white rounded-3xl border-3 border-[#29183B] p-5 sm:p-8 shadow-[6px_6px_0px_#29183B] text-left max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b-2 border-[#29183B]/10">
            <div>
              <span className="text-[11px] sm:text-xs font-black text-[#1EBF9A] uppercase tracking-wider">
                Exemplo de Trilha Ativa
              </span>
              <h2 className="text-lg sm:text-2xl font-black text-[#29183B]">
                8º Ano · Matemática & Português
              </h2>
            </div>
            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <div className="flex items-center gap-1.5 bg-[#FAF8F5] border-2 border-[#29183B] px-3 py-1 rounded-xl font-black text-xs sm:text-sm">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>3 dias seguidos</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#E8F9F5] border-2 border-[#1EBF9A] text-[#1EBF9A] px-3 py-1 rounded-xl font-black text-xs sm:text-sm">
                <Trophy className="w-4 h-4" />
                <span>Liga Prata</span>
              </div>
            </div>
          </div>

          {/* Grid Interativo de Exemplo */}
          <div className="grid sm:grid-cols-3 gap-3.5">
            <div className="bg-[#FAF8F5] rounded-2xl border-2 border-[#29183B] p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black text-[#1EBF9A] uppercase">Português</span>
                  <span className="text-[11px] font-bold bg-white border border-[#29183B]/20 px-2 py-0.5 rounded-md">Concluído</span>
                </div>
                <h3 className="font-extrabold text-[#29183B] text-sm sm:text-base mb-1">Interpretação Textual</h3>
                <p className="text-xs text-[#554C62]">Identificação de ideias centrais e contexto.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#29183B]/10 flex items-center justify-between text-xs font-bold text-[#1EBF9A]">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> 100% Acertos
                </span>
                <span>+50 pts</span>
              </div>
            </div>

            <div className="bg-[#29183B] text-white rounded-2xl border-2 border-[#29183B] p-4 flex flex-col justify-between shadow-[4px_4px_0px_#1EBF9A]">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black text-[#1EBF9A] uppercase">Matemática</span>
                  <span className="text-[11px] font-bold bg-[#1EBF9A] text-[#29183B] px-2 py-0.5 rounded-md">Em andamento</span>
                </div>
                <h3 className="font-extrabold text-white text-sm sm:text-base mb-1">Frações & Operações</h3>
                <p className="text-xs text-white/70">Soma e subtração com diferentes denominadores.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1 text-[#1EBF9A]">
                  <PlayCircle className="w-4 h-4" /> 1 videoaula restante
                </span>
                <span className="text-[#1EBF9A]">+70 pts</span>
              </div>
            </div>

            <div className="bg-[#FAF8F5] rounded-2xl border-2 border-[#29183B]/30 border-dashed p-4 flex flex-col justify-between opacity-85">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black text-[#7A7286] uppercase">Próximo Passo</span>
                  <span className="text-[11px] font-bold bg-white border border-[#29183B]/20 px-2 py-0.5 rounded-md">Bloqueado</span>
                </div>
                <h3 className="font-extrabold text-[#29183B] text-sm sm:text-base mb-1">Equações do 1º Grau</h3>
                <p className="text-xs text-[#554C62]">Álgebra simplificada com exercícios práticos.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#29183B]/10 flex items-center justify-between text-xs font-bold text-[#7A7286]">
                <span>Desbloqueia na fase 3</span>
                <span>+80 pts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Passo a Passo - Carrossel Interativo Responsivo (Mobile & Desktop) */}
      <section className="bg-[#29183B] text-white py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs sm:text-sm font-black tracking-[0.2em] text-[#1EBF9A] uppercase">
            Passo a passo
          </span>
          <h2 className="text-2xl sm:text-5xl font-black text-white mt-1.5 mb-3 sm:mb-4 tracking-tight">
            Como funciona na prática
          </h2>
          <p className="text-sm sm:text-lg text-white/70 max-w-lg mx-auto mb-8 sm:mb-12">
            Em 4 etapas você começa a aprender com método e sem enrolação.
          </p>

          {/* Card Principal do Carrossel (Apenas o Card tem Swipe de Toque) */}
          <div className="relative select-none">
            <div
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="bg-white text-[#29183B] rounded-3xl border-3 border-[#29183B] p-6 sm:p-10 shadow-[6px_6px_0px_#1EBF9A] text-left transition-all duration-300 cursor-grab active:cursor-grabbing"
            >
              {/* Linha Superior: Número grande + Tag + Ícone */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl sm:text-6xl font-black text-[#1EBF9A] leading-none">
                    {carouselSteps[currentStep].num}
                  </span>
                  <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider bg-[#E8F9F5] text-[#1EBF9A] px-3 py-1 rounded-full border border-[#1EBF9A]/30">
                    {carouselSteps[currentStep].tag}
                  </span>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-[#29183B] text-white flex items-center justify-center flex-shrink-0">
                  {(() => {
                    const StepIcon = carouselSteps[currentStep].icon
                    return <StepIcon className="w-6 h-6 text-[#1EBF9A]" />
                  })()}
                </div>
              </div>

              {/* Título do Passo */}
              <h3 className="text-xl sm:text-3xl font-black text-[#29183B] mb-3">
                {carouselSteps[currentStep].title}
              </h3>

              {/* Linha divisória */}
              <div className="border-t-2 border-[#29183B]/10 my-4" />

              {/* Descrição */}
              <p className="text-sm sm:text-lg text-[#554C62] leading-relaxed font-medium">
                {carouselSteps[currentStep].description}
              </p>
            </div>

            {/* Controles do Carrossel (Fora dos eventos de toque do card) */}
            <div className="flex items-center justify-between mt-6 sm:mt-8 gap-3">
              {/* Botão Anterior */}
              <button
                type="button"
                onClick={prevSlide}
                className="inline-flex items-center justify-center w-12 h-12 sm:w-auto sm:px-5 sm:py-3 rounded-2xl bg-white text-[#29183B] font-bold text-sm border-2 border-white shadow-[3px_3px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all active:scale-95"
                title="Passo anterior"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="hidden sm:inline ml-1">Anterior</span>
              </button>

              {/* Indicadores de bolinhas */}
              <div className="flex items-center gap-2 sm:gap-3">
                {carouselSteps.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentStep(idx)}
                    className={`transition-all ${
                      currentStep === idx
                        ? 'w-8 sm:w-10 h-3.5 bg-[#1EBF9A] rounded-full'
                        : 'w-3.5 h-3.5 bg-white/30 hover:bg-white/60 rounded-full'
                    }`}
                  />
                ))}
              </div>

              {/* Botão Próximo */}
              <button
                type="button"
                onClick={nextSlide}
                className="inline-flex items-center justify-center w-12 h-12 sm:w-auto sm:px-5 sm:py-3 rounded-2xl bg-[#1EBF9A] text-[#29183B] font-black text-sm border-2 border-[#1EBF9A] shadow-[3px_3px_0px_#FAF8F5] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all active:scale-95"
                title="Próximo passo"
              >
                <span className="hidden sm:inline mr-1">Próximo</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="bg-[#29183B] text-white rounded-3xl border-3 border-[#29183B] p-7 sm:p-14 shadow-[8px_8px_0px_#1EBF9A] relative overflow-hidden">
          <div className="grid lg:grid-cols-5 gap-8 items-center relative z-10">
            <div className="lg:col-span-3 text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-black text-[#1EBF9A] uppercase tracking-wider mb-4">
                <Zap className="w-4 h-4 text-[#1EBF9A]" />
                Comece em menos de 1 minuto
              </div>
              <h2 className="text-2xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                Sua jornada de aprendizado começa agora.
              </h2>
              <p className="text-sm sm:text-lg text-white/80 leading-relaxed font-medium mb-6">
                Descubra seus pontos fortes, conquiste medalhas e avance nos seus estudos no seu próprio ritmo.
              </p>

              <div className="space-y-2.5 mb-8">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90 font-bold">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#1EBF9A] flex-shrink-0" />
                  <span>Acesso facilitado via Gov.br</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90 font-bold">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#1EBF9A] flex-shrink-0" />
                  <span>Teste de nível e diagnóstico imediato</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90 font-bold">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#1EBF9A] flex-shrink-0" />
                  <span>Conteúdo alinhado à BNCC do 6º ao 9º ano</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <Link
                  to="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#1EBF9A] text-[#29183B] font-black text-base sm:text-lg rounded-2xl border-2 border-[#1EBF9A] shadow-[4px_4px_0px_#FAF8F5] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  Criar minha conta
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/planos"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 bg-white/10 text-white font-bold text-base rounded-2xl border border-white/30 hover:bg-white/20 transition-all"
                >
                  Ver planos
                </Link>
              </div>
            </div>

            {/* Logo Circular no CTA */}
            <div className="lg:col-span-2 flex flex-col items-center justify-center">
              <img
                src="/logo.png"
                alt="Lumina"
                className="w-28 h-28 sm:w-44 sm:h-44 rounded-full border-4 border-white shadow-[6px_6px_0px_#1EBF9A] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#29183B] border-t border-white/10 py-10 sm:py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <Logo light />
          <p className="text-xs sm:text-sm text-white/70 font-medium">
            © 2026 Lumina Freire · Educação com sentido
          </p>
        </div>
      </footer>
    </div>
  )
}
