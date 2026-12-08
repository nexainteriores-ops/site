import { motion, MotionConfig } from 'motion/react';
import { Instagram, Menu, X, ArrowRight } from 'lucide-react';
import { useState, lazy, Suspense, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { trackLead } from './lib/fbPixel';

const Collections = lazy(() => import('./components/Collections').then((m) => ({ default: m.Collections })));
const AboutSection = lazy(() => import('./components/AboutSection').then((m) => ({ default: m.AboutSection })));
const VIPSection = lazy(() => import('./components/VIPSection').then((m) => ({ default: m.VIPSection })));
const VisitSection = lazy(() => import('./components/VisitSection').then((m) => ({ default: m.VisitSection })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));
const SEOData = lazy(() => import('./components/SEOData').then((m) => ({ default: m.SEOData })));

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Navegação principal"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-surface-base/95 backdrop-blur-xl border-b border-white/10 py-3.5'
          : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <img
            src="/logo.webp"
            alt="Nexa Interiores"
            className="h-9 sm:h-10 w-auto object-contain transition-opacity duration-300 group-hover:opacity-85"
          />
        </a>

        {/* Editorial Nav Links */}
        <div className="hidden lg:flex items-center gap-9 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-secondary">
          <a href="#ambientes" className="hover:text-ink-primary transition-colors">
            Ambientes
          </a>
          <a href="#colecoes" className="hover:text-ink-primary transition-colors">
            Catálogo
          </a>
          <a href="#savoir-faire" className="hover:text-ink-primary transition-colors">
            Savoir-Faire
          </a>
          <a href="#curadoria" className="hover:text-champagne-light transition-colors">
            Curadoria
          </a>
          <a href="#visita" className="hover:text-ink-primary transition-colors">
            Showroom
          </a>
        </div>

        {/* Right Action & Instagram */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="https://instagram.com/nexainteriores"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Nexa Interiores"
            className="p-2.5 text-ink-secondary hover:text-ink-primary border border-white/15 hover:border-white/35 transition-colors"
          >
            <Instagram size={16} />
          </a>
          <a
            href="https://wa.me/5516997908686?text=Olá! Gostaria de agendar um atendimento exclusivo com o Concierge da Nexa."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead('navbar')}
            className="px-5 py-2.5 bg-ink-primary text-surface-base text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-champagne-light transition-colors"
          >
            Concierge
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="lg:hidden text-ink-primary p-2"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-surface-base/98 backdrop-blur-2xl border-t border-white/10 p-6 flex flex-col gap-5 text-xs font-medium uppercase tracking-[0.2em] text-ink-secondary">
          <a href="#ambientes" className="hover:text-ink-primary" onClick={() => setIsOpen(false)}>
            Ambientes
          </a>
          <a href="#colecoes" className="hover:text-ink-primary" onClick={() => setIsOpen(false)}>
            Catálogo
          </a>
          <a href="#savoir-faire" className="hover:text-ink-primary" onClick={() => setIsOpen(false)}>
            Savoir-Faire
          </a>
          <a href="#curadoria" className="hover:text-champagne-light" onClick={() => setIsOpen(false)}>
            Curadoria de Interiores
          </a>
          <a href="#visita" className="hover:text-ink-primary" onClick={() => setIsOpen(false)}>
            Showroom
          </a>
          <a
            href="https://wa.me/5516997908686?text=Olá! Gostaria de agendar um atendimento exclusivo com o Concierge da Nexa."
            target="_blank"
            rel="noopener noreferrer"
            className="pt-3 border-t border-white/10 text-champagne"
            onClick={() => setIsOpen(false)}
          >
            Falar com Concierge
          </a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface-base">
      {/* Calm, Static Editorial Photography */}
      <div className="absolute inset-0 z-0">
        <picture className="absolute inset-0 w-full h-full">
          <source media="(max-width: 768px)" srcSet="/images/hero-mobile-opt.webp" />
          <img
            src="/images/hero-opt.webp"
            alt="Nexa Interiores — Alta Decoração e Mobiliário de Alto Padrão em Ribeirão Preto"
            className="w-full h-full object-cover opacity-55"
            referrerPolicy="no-referrer"
            fetchPriority="high"
            width="1920"
            height="1080"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-surface-base via-surface-base/45 to-black/60" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-champagne uppercase tracking-[0.32em] text-[11px] sm:text-xs font-medium mb-6">
            Alta Decoração • Ribeirão Preto
          </span>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif font-medium tracking-tight mb-7 text-ink-primary leading-[1.02]">
            Luxo, <br />
            <span className="italic font-light text-champagne-light">Redefinido.</span>
          </h1>

          <p className="text-ink-secondary text-base sm:text-lg max-w-[54ch] mx-auto mb-10 leading-relaxed font-light">
            A tradição do savoir-faire, marcenaria fina e design contemporâneo. Mobiliário exclusivo direto das maiores feiras mundiais para a sua residência.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#colecoes"
              className="w-full sm:w-auto px-8 py-4 bg-ink-primary text-surface-base font-semibold text-xs uppercase tracking-[0.2em] hover:bg-champagne-light transition-colors"
            >
              Explorar Catálogo
            </a>
            <a
              href="https://wa.me/5516997908686?text=Olá! Gostaria de agendar um atendimento exclusivo com o Concierge da Nexa."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLead('hero')}
              className="w-full sm:w-auto px-8 py-4 bg-surface-base/55 hover:bg-white/10 text-ink-primary font-medium text-xs uppercase tracking-[0.2em] border border-white/25 hover:border-ink-primary transition-colors backdrop-blur-sm"
            >
              Curadoria Privativa
            </a>
          </div>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-65"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-ink-secondary">Deslize</span>
        <div className="w-px h-8 bg-gradient-to-b from-champagne to-transparent" />
      </div>
    </section>
  );
};

interface MacroEnvironmentsProps {
  onSelectCategory: (category: string) => void;
}

const MacroEnvironments = ({ onSelectCategory }: MacroEnvironmentsProps) => {
  const environments = [
    {
      title: 'Living',
      subtitle: 'Sofás modulares e poltronas de desenho autoral.',
      image: '/images/sofas/s1.webp',
      categoryKey: 'sofas',
    },
    {
      title: 'Jantar',
      subtitle: 'Mesas em mármores selecionados e cadeiras esculpidas.',
      image: '/images/salas-de-jantar/m1.webp',
      categoryKey: 'salas-de-jantar',
    },
    {
      title: 'Mesas & Apoio',
      subtitle: 'Composições orgânicas em madeira nobre e latão.',
      image: '/images/mesas/m1.webp',
      categoryKey: 'mesas',
    },
    {
      title: 'Objetos de Arte',
      subtitle: 'Vidros de Murano, esculturas e iluminação decorativa.',
      image: '/images/decoracao/d1.webp',
      categoryKey: 'decoracao',
    },
  ];

  const handleEnvironmentClick = (categoryKey: string) => {
    onSelectCategory(categoryKey);
    const section = document.getElementById('colecoes');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="ambientes"
      className="py-24 sm:py-32 px-4 sm:px-6 bg-surface-elevated border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-champagne uppercase tracking-[0.28em] text-[11px] font-medium block mb-3">
            Ambientes
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-medium text-ink-primary tracking-tight">
            Descubra as Atmosferas
          </h2>
          <p className="text-ink-secondary text-sm sm:text-base mt-4 leading-relaxed">
            Cada espaço é concebido como uma composição arquitetônica singular, onde proporção, luz e matéria-prima convivem em equilíbrio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {environments.map((env, i) => (
            <motion.button
              type="button"
              key={env.title}
              onClick={() => handleEnvironmentClick(env.categoryKey)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="group relative rounded-sm overflow-hidden bg-surface-base border border-white/10 hover:border-champagne/60 transition-colors duration-300 aspect-[4/5] sm:aspect-[3/4] text-left cursor-pointer"
            >
              <img
                src={env.image}
                alt={env.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out opacity-85 group-hover:opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end">
                <span className="text-[10px] text-champagne uppercase tracking-[0.26em] font-medium block mb-1.5">
                  Nexa Interiores
                </span>
                <h3 className="text-2xl font-serif font-medium text-ink-primary mb-2 group-hover:text-champagne-light transition-colors">
                  {env.title}
                </h3>
                <p className="text-ink-secondary text-xs sm:text-sm line-clamp-2 leading-relaxed">
                  {env.subtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-champagne group-hover:translate-x-1 transition-transform">
                  <span>Ver seleção</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

const SavoirFaireSection = () => {
  const pillars = [
    {
      tag: 'Visão',
      title: 'Curadoria Internacional',
      desc: 'Acompanhamos de perto os principais salões de Milão, Paris e Copenhague para trazer lançamentos contemporâneos de vanguarda com exclusividade para Ribeirão Preto.',
    },
    {
      tag: 'Forma',
      title: 'Geometria Escultural',
      desc: 'Linhas orgânicas fluidas, curvas envolventes e proporções arquitetônicas pensadas para conferir presença sem perder a leveza visual nos livings de alto padrão.',
    },
    {
      tag: 'Matéria',
      title: 'Matéria-Prima Nobre',
      desc: 'Linhos belgas puros, couros de curtume italiano, mármores naturais selecionados em jazida e madeiras maciças certificadas com acabamento artesanal.',
    },
  ];

  return (
    <section
      id="savoir-faire"
      className="py-24 sm:py-32 px-6 bg-surface-elevated border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-champagne uppercase tracking-[0.28em] text-[11px] font-medium block mb-3">
            A Alma da Marca
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-medium text-ink-primary tracking-tight">
            Savoir-Faire & Excelência
          </h2>
          <p className="text-ink-secondary text-sm sm:text-base mt-4 leading-relaxed">
            Uma curadoria rigorosa onde cada detalhe construtivo reflete herança artesanal e arquitetura contemporânea.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((item, i) => (
            <motion.div
              key={item.tag}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="group p-8 rounded-sm bg-surface-base border border-white/10 hover:border-champagne/50 transition-colors flex flex-col justify-between space-y-8"
            >
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-champagne block mb-4">
                  {item.tag}
                </span>
                <h3 className="text-2xl font-serif font-medium text-ink-primary tracking-tight mb-3">
                  {item.title}
                </h3>
                <p className="text-ink-secondary text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="w-12 h-px bg-white/15 group-hover:bg-champagne transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const loader = document.getElementById('app-loader');
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.remove();
      }, 500);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen font-sans bg-surface-base text-ink-primary">
        <Suspense fallback={null}>
          <SEOData />
        </Suspense>
        <Navbar />
        <main>
          <Hero />
          <MacroEnvironments onSelectCategory={setSelectedCategory} />
          <Suspense fallback={<div className="h-96 bg-surface-base" />}>
            <Collections
              activeCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            <SavoirFaireSection />
            <div id="curadoria">
              <AboutSection />
            </div>
            <VIPSection />
            <VisitSection />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <Analytics />
      </div>
    </MotionConfig>
  );
}
