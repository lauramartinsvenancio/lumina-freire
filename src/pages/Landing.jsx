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
        {/* Mascote Hero em Vetor Ultra-Nítido */}
        <div className="flex justify-center mb-5 sm:mb-6">
          <img
            src="/logo.svg"
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = '/logo.png'
            }}
            alt="Lumina"
            className="w-24 h-24 sm:w-36 sm:h-36 rounded-full border-3 sm:border-4 border-[#29183B] shadow-[5px_5px_0px_#1EBF9A] object-contain hover:scale-105 transition-transform duration-200"
          />
        </div>

        {/* Citação Inspiradora de Paulo Freire */}
        <div className="inline-flex items-center gap-2 bg-white border-2 border-[#29183B] px-4 py-2 rounded-2xl shadow-[3px_3px_0px_#1EBF9A] mb-6 max-w-xl mx-auto">
          <Sparkles className="w-4 h-4 text-[#1EBF9A] flex-shrink-0" />
          <p className="text-xs sm:text-sm font-bold text-[#29183B] italic">
            &ldquo;A educação não transforma o mundo. A educação muda as pessoas. Pessoas transformam o mundo.&rdquo;
            <span className="not-italic font-black text-[#1EBF9A] ml-1.5">— Paulo Freire</span>
          </p>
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

        {/* Preview da Experiência Real da Trilha de Estudos */}
        <div className="bg-[#FAF8F5] rounded-3xl border-3 border-[#29183B] p-4 sm:p-7 shadow-[6px_6px_0px_#29183B] text-left max-w-4xl mx-auto space-y-4 sm:space-y-6">
          {/* Header da Trilha Real (Identificado como Exemplo) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-[#29183B]/10">
            <div>
              <span className="text-[10px] sm:text-xs font-black text-[#1EBF9A] uppercase tracking-[0.15em] block">
                Exemplo de Trilha Ativa · Simulação
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-[#29183B] tracking-tight">
                Sua Trilha de Estudos (Exemplo: 8º Ano)
              </h2>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-[10px] sm:text-xs font-black px-3 py-1 rounded-full bg-[#E8F9F5] text-[#1EBF9A] border border-[#1EBF9A]/30">
                Fundamental II · 8º Ano
              </span>
            </div>
          </div>

          {/* Painel de Estatísticas da Trilha */}
          <div className="bg-[#29183B] text-white rounded-2xl sm:rounded-3xl border-3 border-[#29183B] p-4 sm:p-5 shadow-[4px_4px_0px_#1EBF9A]">
            <div className="grid grid-cols-3 gap-2 sm:gap-4 divide-x divide-white/10">
              <div className="pr-2 sm:pr-3">
                <div className="flex items-center gap-1 text-white/70 text-[10px] sm:text-xs font-bold mb-0.5">
                  <Flame className="w-3.5 h-3.5 text-[#1EBF9A]" />
                  <span>Pontos XP</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-base sm:text-2xl font-black text-white">300</span>
                  <span className="text-[10px] font-bold text-[#1EBF9A]">XP</span>
                </div>
              </div>

              <div className="px-2 sm:px-3">
                <div className="flex items-center gap-1 text-white/70 text-[10px] sm:text-xs font-bold mb-0.5">
                  <Trophy className="w-3.5 h-3.5 text-[#1EBF9A]" />
                  <span>Divisão</span>
                </div>
                <span className="text-xs sm:text-xl font-black text-white block truncate">
                  Liga Prata
                </span>
              </div>

              <div className="pl-2 sm:pl-3">
                <div className="flex items-center gap-1 text-white/70 text-[10px] sm:text-xs font-bold mb-0.5">
                  <Zap className="w-3.5 h-3.5 text-[#1EBF9A]" />
                  <span>Português</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-base sm:text-2xl font-black text-white">50%</span>
                  <span className="text-[10px] font-bold text-white/60">(2/4)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Seletor de Disciplinas (Tabs Reais) */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div className="p-3 sm:p-4 rounded-2xl border-3 border-[#29183B] bg-[#29183B] text-white shadow-[3px_3px_0px_#1EBF9A] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-4 h-4 text-[#1EBF9A]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-xs sm:text-base truncate">Português</h3>
                  <p className="text-[10px] text-white/70 truncate hidden sm:block">Leitura e gramática</p>
                </div>
              </div>
              <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#1EBF9A] text-[#29183B]">
                2/4
              </span>
            </div>

            <div className="p-3 sm:p-4 rounded-2xl border-2 sm:border-3 border-[#29183B] bg-white text-[#29183B] shadow-[2px_2px_0px_#29183B] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#FAF8F5] border border-[#29183B]/20 flex items-center justify-center flex-shrink-0">
                  <Brain className="w-4 h-4 text-[#29183B]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-xs sm:text-base truncate">Matemática</h3>
                  <p className="text-[10px] text-[#7A7286] truncate hidden sm:block">Frações e álgebra</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FAF8F5] text-[#7A7286] border border-[#29183B]/20">
                1/4
              </span>
            </div>
          </div>

          {/* Card da Sessão 1 da Trilha Real */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border-3 border-[#29183B] p-4 sm:p-6 shadow-[4px_4px_0px_#29183B]">
            {/* Header da Sessão */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#29183B]/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#E8F9F5] border-2 border-[#1EBF9A] text-[#1EBF9A] font-black flex items-center justify-center text-xs sm:text-sm shadow-[1px_1px_0px_#1EBF9A]">
                  1
                </div>
                <div>
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-[#1EBF9A] block">
                    Sessão 1
                  </span>
                  <h3 className="font-black text-sm sm:text-lg text-[#29183B]">
                    Leitura e Compreensão
                  </h3>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-bold text-[#554C62]">
                  1 de 2 concluídas
                </span>
                <div className="w-20 sm:w-28 h-1.5 bg-[#FAF8F5] border border-[#29183B]/20 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-[#1EBF9A] rounded-full w-1/2" />
                </div>
              </div>
            </div>

            {/* Lista Real de Lições da Sessão */}
            <div className="space-y-2.5">
              {/* Lição 1: Concluída */}
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border-2 border-[#1EBF9A] bg-[#E8F9F5] shadow-[2px_2px_0px_#1EBF9A]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-white border border-[#1EBF9A] text-[#1EBF9A] flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#1EBF9A]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-xs sm:text-sm text-[#29183B] truncate">
                      Interpretação de Textos
                    </h4>
                    <p className="text-[10px] text-[#554C62] font-semibold truncate">
                      Leitura e compreensão · 6º Ano · Prof. Noslen
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-white text-[#1EBF9A] border border-[#1EBF9A]/30">
                    +50 XP
                  </span>
                  <span className="text-xs font-black text-[#1EBF9A] hidden sm:inline">
                    Concluído
                  </span>
                </div>
              </div>

              {/* Lição 2: Em Andamento */}
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border-2 border-[#29183B] bg-[#FAF8F5] shadow-[2px_2px_0px_#29183B]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#29183B] text-[#1EBF9A] flex items-center justify-center flex-shrink-0">
                    <PlayCircle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-xs sm:text-sm text-[#29183B] truncate">
                      Tipos e Gêneros Textuais
                    </h4>
                    <p className="text-[10px] text-[#7A7286] font-semibold truncate">
                      Gêneros textuais · 7º Ano · Prof.ª Francinete
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#29183B] text-white">
                    +40 XP
                  </span>
                  <span className="text-xs font-black text-[#29183B] hidden sm:inline">
                    Iniciar Lição
                  </span>
                </div>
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
                src="/logo.svg"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = '/logo.png'
                }}
                alt="Lumina"
                className="w-28 h-28 sm:w-44 sm:h-44 rounded-full border-4 border-white shadow-[6px_6px_0px_#1EBF9A] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#29183B] border-t border-white/10 py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Logo light />
            <p className="text-xs sm:text-sm text-white/80 font-medium max-w-xl leading-relaxed">
              Site desenvolvido para o grupo de TCC <strong>Lumina Freire</strong> da <strong>ETEC José Miguel Soares</strong> por <strong>Laura Martins Venancio</strong>.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/lauramartinsvenancio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-[#29183B] border border-white/25 text-xs sm:text-sm font-black transition-all shadow-sm group"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub · Laura Martins Venancio</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
