import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import { trackLead } from '../lib/fbPixel';

export const AboutSection = () => {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const pillars = [
    {
      icon: Compass,
      title: 'Leitura Espacial & Proporção',
      description:
        'Analisamos a planta da sua sala ou living para indicar as medidas exatas de sofás modulares, tapetes e mesas que valorizam a circulação e o pé-direito.',
    },
    {
      icon: Layers,
      title: 'Amostras Reais de Tecidos',
      description:
        'Disponibilizamos amostras físicas de linhos belgas, bouclés, couros legítimos e lâminas naturais de madeira para testar na iluminação da sua residência.',
    },
    {
      icon: ShieldCheck,
      title: 'Entrega & Montagem Própria',
      description:
        'Entrega agendada e montagem especializada realizada pela equipe da própria Nexa, com cuidado minucioso em cada acabamento.',
    },
  ];

  return (
    <section
      id="sobre"
      ref={ref}
      className="relative py-24 md:py-32 px-6 overflow-hidden bg-surface-base border-t border-white/10"
    >
      {/* Subtle Background Photography */}
      <div className="absolute inset-0 z-0">
        <motion.div
          style={prefersReducedMotion ? undefined : { y }}
          className="absolute inset-0 w-full h-[116%] -top-[8%]"
        >
          <img
            src="/images/faxada.webp"
            alt="Showroom Nexa Interiores em Ribeirão Preto"
            loading="lazy"
            className="w-full h-full object-cover opacity-20 grayscale contrast-125"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-surface-base via-surface-base/75 to-surface-base" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-14">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-champagne uppercase tracking-[0.28em] text-[11px] font-medium mb-4">
            Serviço de Interiores • Curadoria Gratuita
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-medium text-ink-primary tracking-tight leading-tight">
            Curadoria Privativa de Interiores
          </h2>
          <p className="text-ink-secondary text-sm sm:text-base mt-4 leading-relaxed font-light">
            Mais do que mobiliário: oferecemos um serviço dedicado de consultoria e especificação sob medida para sua residência ou projeto arquitetônico em Ribeirão Preto.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-7 sm:p-8 rounded-sm bg-surface-elevated/90 border border-white/10 text-left space-y-4 backdrop-blur-sm"
              >
                <span className="p-2.5 bg-champagne/10 border border-champagne/25 text-champagne inline-flex">
                  <Icon size={18} />
                </span>
                <h3 className="font-serif font-medium text-ink-primary text-xl">
                  {pillar.title}
                </h3>
                <p className="text-ink-secondary text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <a
            href="https://wa.me/5516997908686?text=Olá! Gostaria de agendar minha Curadoria de Interiores Privativa com a Nexa."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead('about_section')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-ink-primary text-surface-base text-xs font-semibold uppercase tracking-[0.2em] hover:bg-champagne-light transition-colors"
          >
            <span>Agendar Curadoria Privativa</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};
