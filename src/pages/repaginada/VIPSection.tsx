import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { trackContact } from '../../lib/fbPixel';

export const VIPSection = () => {
  return (
    <section
      id="vip"
      className="py-20 sm:py-24 px-6 bg-surface-elevated border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="bg-surface-base p-10 md:p-16 rounded-sm text-center border border-champagne/30"
        >
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="inline-block text-champagne text-[11px] font-medium tracking-[0.28em] uppercase">
              Acesso Reservado
            </span>

            <h2 className="text-3xl sm:text-5xl font-serif font-medium text-ink-primary tracking-tight leading-tight">
              Círculo Privé <br />
              <span className="italic font-light text-champagne-light">
                Nexa Interiores
              </span>
            </h2>

            <p className="text-ink-secondary text-sm sm:text-base leading-relaxed font-light max-w-[52ch] mx-auto">
              Acesso antecipado a lançamentos de mobiliário assinado e peças de edição limitada antes da abertura ao público geral, com condições exclusivas de reserva.
            </p>

            <div className="pt-4">
              <a
                href="https://chat.whatsapp.com/EGT9JtbiFU94ZStAdiQoNF?s=cl&p=i&mlu=4&amv=0"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact()}
                className="inline-flex items-center gap-3 px-8 py-4 bg-champagne hover:bg-champagne-light text-surface-base font-semibold text-xs uppercase tracking-[0.2em] transition-colors"
              >
                <span>Ingressar no Círculo Privé</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
