import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle, CreditCard, GraduationCap, HeartHandshake } from 'lucide-react'
import { Logo } from '../components/Logo'

const govFeatures = [
  'Todas as lições de Português e Matemática',
  'Teste de proficiência',
  'Trilha adaptativa',
  'Sistema de pontos e ligas',
  'Conquistas e ranking',
]

const premiumFeatures = [
  'Tudo do plano gratuito',
  'Acesso direto sem verificação Gov.br',
  'Relatórios de progresso detalhados',
  'Suporte prioritário',
  'Conteúdo novo em primeira mão',
  'Sem anúncios',
]

export default function Planos() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#29183B] font-sans antialiased">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b-2 border-[#29183B]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#29183B] hover:text-[#1EBF9A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-8 text-center">
        <div className="inline-flex items-center gap-2 bg-white rounded-full border-2 border-[#29183B] px-4 py-1 mb-5 shadow-[2px_2px_0px_#29183B]">
          <GraduationCap className="w-4 h-4 text-[#1EBF9A]" />
          <span className="text-xs sm:text-sm font-bold text-[#29183B]">Planos e acesso</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#29183B] mb-4 leading-tight">
          Escolha como você quer <span className="text-[#1EBF9A]">estudar</span>
        </h1>
        <p className="text-[#554C62] text-base sm:text-lg max-w-xl mx-auto">
          Acesso gratuito para estudantes de baixa renda via Gov.br, ou plano completo com
          assinatura direta.
        </p>
      </section>

      {/* Cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Gov plan */}
          <div className="bg-white rounded-3xl border-2 border-[#29183B] p-7 sm:p-8 shadow-[6px_6px_0px_#29183B] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border-2 border-[#29183B]/20 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-[#1EBF9A]" />
                </div>
                <div>
                  <h2 className="font-extrabold text-xl text-[#29183B]">Acesso Gov.br</h2>
                  <p className="text-xs sm:text-sm text-[#7A7286]">Para baixa renda</p>
                </div>
              </div>

              <div className="mb-5">
                <span className="text-4xl font-extrabold text-[#29183B]">Gratuito</span>
                <span className="text-xs sm:text-sm text-[#7A7286] ml-1.5 font-medium">/ para sempre</span>
              </div>

              <p className="text-xs sm:text-sm text-[#554C62] mb-6 leading-relaxed">
                Estudantes de baixa renda acessam a plataforma gratuitamente via Gov.br. Seus dados
                escolares são importados automaticamente.
              </p>

              <ul className="space-y-3 mb-8">
                {govFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#29183B] font-medium">
                    <div className="w-5 h-5 rounded-full bg-[#1EBF9A]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-3.5 h-3.5 text-[#1EBF9A]" />
                    </div>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/register?access=gov"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white text-[#29183B] font-bold rounded-xl border-2 border-[#29183B] shadow-[3px_3px_0px_#29183B] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              Entrar com Gov.br
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Premium plan */}
          <div className="bg-[#29183B] rounded-3xl border-2 border-[#29183B] p-7 sm:p-8 shadow-[6px_6px_0px_#1EBF9A] flex flex-col justify-between relative text-white">
            <div className="absolute -top-3.5 right-6 bg-[#1EBF9A] text-[#29183B] text-xs font-black px-3.5 py-1 rounded-full border-2 border-[#29183B] uppercase tracking-wide">
              Recomendado
            </div>

            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-[#1EBF9A]" />
                </div>
                <div>
                  <h2 className="font-extrabold text-xl text-white">Plano de estudos</h2>
                  <p className="text-xs sm:text-sm text-white/60">Assinatura completa</p>
                </div>
              </div>

              <div className="mb-5">
                <span className="text-4xl font-extrabold text-white">R$ 39,90</span>
                <span className="text-xs sm:text-sm text-white/60 ml-1.5 font-medium">/ mês</span>
              </div>

              <p className="text-xs sm:text-sm text-white/70 mb-6 leading-relaxed font-normal">
                Acesso completo à plataforma sem necessidade de verificação Gov.br. Ideal para quem
                quer todos os recursos sem burocracia.
              </p>

              <ul className="space-y-3 mb-8">
                {premiumFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-white font-medium">
                    <div className="w-5 h-5 rounded-full bg-[#1EBF9A] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-3.5 h-3.5 text-[#29183B]" strokeWidth={3} />
                    </div>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/register?access=subscription"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1EBF9A] text-[#29183B] font-extrabold rounded-xl border-2 border-[#29183B] shadow-[3px_3px_0px_#FAF8F5] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              Assinar plano
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Note */}
        <div className="mt-10 bg-white rounded-2xl border-2 border-[#29183B] p-6 shadow-[4px_4px_0px_#29183B]">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] border-2 border-[#29183B]/20 flex items-center justify-center flex-shrink-0">
              <HeartHandshake className="w-5 h-5 text-[#1EBF9A]" />
            </div>
            <div>
              <h3 className="font-bold text-[#29183B] mb-1">Mesma qualidade de ensino</h3>
              <p className="text-xs sm:text-sm text-[#554C62] leading-relaxed">
                Ambos os planos oferecem o mesmo conteúdo educacional. A diferença está na forma de
                acesso e nos recursos extras do plano assinado. Acreditamos que educação de qualidade
                é um direito — por isso o acesso gratuito existe para quem precisa.
              </p>
            </div>
          </div>
        </div>

        <p className="text-center text-xs sm:text-sm text-[#7A7286] mt-8">
          Já tem conta?{' '}
          <Link to="/login" className="font-bold text-[#1EBF9A] hover:underline">
            Entrar
          </Link>
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-[#29183B] border-t border-white/10 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo light />
          <p className="text-xs text-white/60 font-medium">
            © 2026 Lumina Freire · Educação com sentido
          </p>
        </div>
      </footer>
    </div>
  )
}
