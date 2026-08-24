import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, CheckCircle2, Trophy, PlayCircle, Award, Flame,
  Brain, ShieldCheck, ChevronLeft, ChevronRight, Zap, Check,
  CreditCard, Sparkles, BookOpen, Star, Crown,
} from 'lucide-react'
import { Logo } from '../components/Logo'

const carouselSteps = [
  {
    num: '01',
    title: 'Entre na plataforma',
    description: 'Acesse gratuitamente com sua conta Gov.br ou assine um plano direto em segundos.',
    tag: 'Acesso Rápido',
    icon: ShieldCheck,
  },
  {
    num: '02',
    title: 'Escolha seu ano escolar',
    description: 'Trilhas organizadas do 6º ao 9º Ano do Ensino Fundamental II em Português e Matemática.',
    tag: 'Fundamental II',
    icon: Brain,
  },
  {
    num: '03',
    title: 'Assista às aulas e baixe materiais',
    description: 'Videoaulas com professores especialistas e resumos teóricos completos em PDF para download.',
    tag: 'Estudo Ativo',
    icon: PlayCircle,
  },
  {
    num: '04',
    title: 'Ganhe XP, suba de Liga e conquiste medalhas',
    description: 'Responda aos quizzes, dispute o pódio semanal da sua liga e desbloqueie conquistas exclusivas.',
    tag: 'Gamificação',
    icon: Trophy,
  },
]

const plans = [
  {
    id: 'gov',
    title: 'Acesso Gov.br',
    badge: 'Rede Pública',
    badgeStyle: 'bg-[#E8F9F5] text-[#1EBF9A] border-[#1EBF9A]',
    price: 'Gratuito',
    period: '/ para sempre',
    description: 'Acesso 100% gratuito para estudantes da rede pública através da autenticação oficial Gov.br.',
    features: [
      'Todas as aulas de Português e Matemática',
      'Fundamental II (6º, 7º, 8º e 9º Anos)',
      'Quizzes interativos com gabarito comentado',
      'Sistema de XP, Ligas e Pódio semanal',
      'Download de resumos e apostilas em PDF',
      'Conquistas e medalhas colecionáveis',
    ],
    ctaText: 'Entrar com Gov.br',
    ctaLink: '/register?access=gov',
    cardStyle: 'bg-white border-[#29183B] shadow-[5px_5px_0px_#29183B]',
    btnStyle: 'bg-white text-[#29183B] border-2 border-[#29183B] shadow-[3px_3px_0px_#29183B] hover:bg-[#FAF8F5]',
  },
  {
    id: 'anual',
    title: 'Plano Anual Lumina',
    badge: 'Mais Popular · Economize 33%',
    badgeStyle: 'bg-amber-400 text-[#29183B] border-[#29183B] font-black',
    price: 'R$ 19,90',
    period: '/ mês (anual)',
    description: 'O plano mais completo para acelerar o aprendizado escolar sem nenhuma burocracia.',
    popular: true,
    features: [
      'Tudo do plano gratuito liberado',
      'Acesso direto sem necessidade de Gov.br',
      'Economia de 33% em relação ao mensal',
      'Relatórios detalhados de evolução escolar',
      'Acesso antecipado a novos conteúdos',
      'Certificado de conclusão de ciclo',
    ],
    ctaText: 'Assinar Plano Anual',
    ctaLink: '/register?access=subscription',
    cardStyle: 'bg-[#29183B] text-white border-[#29183B] shadow-[6px_6px_0px_#1EBF9A]',
    btnStyle: 'bg-[#1EBF9A] text-[#29183B] font-black border-2 border-[#1EBF9A] shadow-[4px_4px_0px_#FAF8F5] hover:bg-[#18A685]',
  },
  {
    id: 'mensal',
    title: 'Plano Mensal',
    badge: 'Flexível',
    badgeStyle: 'bg-[#FAF8F5] text-[#29183B] border-[#29183B]',
    price: 'R$ 29,90',
    period: '/ mês',
    description: 'Assinatura flexível mês a mês com cancelamento a qualquer momento sem fidelidade.',
    features: [
      'Acesso completo a todas as disciplinas',
      'Trilha adaptativa de estudos',
      'Quizzes ilimitados e sistema de XP',
      'Material de apoio para download',
      'Cancele quando quiser',
    ],
    ctaText: 'Assinar Mensal',
    ctaLink: '/register?access=subscription',
    cardStyle: 'bg-white border-[#29183B] shadow-[5px_5px_0px_#29183B]',
    btnStyle: 'bg-[#29183B] text-white border-2 border-[#29183B] shadow-[3px_3px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none',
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
            <a
              href="#planos"
              className="text-xs sm:text-base font-bold text-[#554C62] hover:text-[#29183B] transition-colors hidden sm:inline"
            >
              Planos
            </a>
            <Link
              to="/login"
              className="text-xs sm:text-base font-bold text-[#29183B] hover:text-[#1EBF9A] transition-colors"
            >
              Entrar
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-4 py-2 sm:px-6 sm:py-2.5 bg-[#29183B] text-white text-xs sm:text-sm font-black rounded-2xl border-2 border-[#29183B] shadow-[3px_3px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              Começar agora
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-16 text-center">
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
          A plataforma de estudos que transforma conteúdos do <strong>6º ao 9º ano</strong> em uma trilha personalizada, gamificada e sem complicação.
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
          <a
            href="#planos"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 sm:px-8 sm:py-4 bg-white text-[#29183B] font-bold text-base sm:text-lg rounded-2xl border-2 border-[#29183B] shadow-[4px_4px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
          >
            Ver planos de assinatura
          </a>
        </div>

        {/* Preview da Experiência (Simulação Visual da Trilha Real) */}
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

          {/* Grid de Lições Exemplo */}
          <div className="grid sm:grid-cols-3 gap-3.5">
            <div className="bg-[#FAF8F5] rounded-2xl border-2 border-[#29183B] p-4 flex flex-col justify-between shadow-[2px_2px_0px_#29183B]">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black text-[#1EBF9A] uppercase">Português</span>
                  <span className="text-[11px] font-bold bg-white border border-[#29183B]/20 px-2 py-0.5 rounded-md text-[#29183B]">Concluído</span>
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
                  <span className="text-[11px] font-bold bg-white border border-[#29183B]/20 px-2 py-0.5 rounded-md text-[#7A7286]">Bloqueado</span>
                </div>
                <h3 className="font-extrabold text-[#29183B] text-sm sm:text-base mb-1">Equações do 1º Grau</h3>
                <p className="text-xs text-[#554C62]">Álgebra simplificada com exercícios práticos.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#29183B]/10 flex items-center justify-between text-xs font-bold text-[#7A7286]">
                <span>Desbloqueia na fase 2</span>
                <span>+70 pts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Passo a Passo - Carrossel Interativo Responsivo */}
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

          {/* Card Principal do Carrossel */}
          <div className="relative select-none">
            <div
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="bg-white text-[#29183B] rounded-3xl border-3 border-[#29183B] p-6 sm:p-10 shadow-[6px_6px_0px_#1EBF9A] text-left transition-all duration-300 cursor-grab active:cursor-grabbing"
            >
              {/* Linha Superior */}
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

            {/* Controles do Carrossel */}
            <div className="flex items-center justify-between mt-6 sm:mt-8 gap-3">
              <button
                type="button"
                onClick={prevSlide}
                className="inline-flex items-center justify-center w-12 h-12 sm:w-auto sm:px-5 sm:py-3 rounded-2xl bg-white text-[#29183B] font-bold text-sm border-2 border-white shadow-[3px_3px_0px_#1EBF9A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all active:scale-95"
                title="Passo anterior"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="hidden sm:inline ml-1">Anterior</span>
              </button>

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

      {/* SEÇÃO DE PLANOS E ASSINATURAS (NOVA & INTEGRADA NA LANDING PAGE) */}
      <section id="planos" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-black text-[#1EBF9A] uppercase tracking-[0.2em] block mb-1">
            Planos e Acesso
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#29183B] tracking-tight mb-4">
            Escolha o plano ideal para seus estudos
          </h2>
          <p className="text-sm sm:text-lg text-[#554C62] font-medium">
            Gratuito para estudantes da rede pública via Gov.br, ou com assinatura direta e relatórios completos.
          </p>
        </div>

        {/* Grid de Planos */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`rounded-3xl border-3 p-6 sm:p-8 flex flex-col justify-between relative transition-all ${p.cardStyle}`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-[#29183B] text-[11px] font-black px-4 py-1 rounded-full border-2 border-[#29183B] uppercase tracking-wider shadow-sm">
                  Mais Popular
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${p.badgeStyle}`}>
                    {p.badge}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black mb-2">
                  {p.title}
                </h3>

                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl sm:text-4xl font-black">{p.price}</span>
                  <span className={`text-xs font-bold ${p.id === 'anual' ? 'text-white/70' : 'text-[#7A7286]'}`}>
                    {p.period}
                  </span>
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed mb-6 font-medium ${p.id === 'anual' ? 'text-white/80' : 'text-[#554C62]'}`}>
                  {p.description}
                </p>

                <div className={`border-t-2 my-5 ${p.id === 'anual' ? 'border-white/15' : 'border-[#29183B]/10'}`} />

                <ul className="space-y-3 mb-8">
                  {p.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        p.id === 'anual' ? 'bg-[#1EBF9A] text-[#29183B]' : 'bg-[#E8F9F5] text-[#1EBF9A]'
                      }`}>
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className={p.id === 'anual' ? 'text-white/95' : 'text-[#29183B]'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={p.ctaLink}
                className={`w-full py-3.5 sm:py-4 rounded-2xl text-center font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${p.btnStyle}`}
              >
                <span>{p.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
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
                  <span>Acesso facilitado via Gov.br ou assinatura direta</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90 font-bold">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#1EBF9A] flex-shrink-0" />
                  <span>Videoaulas e resumos em PDF para download</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90 font-bold">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#1EBF9A] flex-shrink-0" />
                  <span>Conteúdo do 6º ao 9º Ano do Fundamental II</span>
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
                <a
                  href="#planos"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 bg-white/10 text-white font-bold text-base rounded-2xl border border-white/30 hover:bg-white/20 transition-all"
                >
                  Ver planos
                </a>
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
