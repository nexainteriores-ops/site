import { motion } from 'motion/react';
import { MapPin, Clock, ChevronRight, Coffee } from 'lucide-react';
import { useState } from 'react';
import { trackLead, trackFindLocation } from '../lib/fbPixel';

export const VisitSection = () => {
  const [loadIframe, setLoadIframe] = useState(false);

  return (
    <section
      id="visita"
      className="py-24 sm:py-32 px-6 bg-surface-base border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div>
            <span className="inline-block text-champagne uppercase tracking-[0.28em] text-[11px] font-medium mb-3">
              Showroom • Ribeirão Preto
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-medium tracking-tight text-ink-primary leading-tight">
              A Experiência na <br />
              Boutique Nexa.
            </h2>
            <p className="text-ink-secondary text-sm sm:text-base mt-4 leading-relaxed font-light max-w-[54ch]">
              Um convite à imersão no mobiliário exclusivo. Visite nosso espaço no Jardim Botânico para apreciar o conforto ergonômico, a textura dos linhos belgas e a nobreza dos mármores em ambientes completos.
            </p>
          </div>

          <div className="space-y-5 pt-2">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-surface-elevated border border-white/10 text-champagne shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-medium text-ink-primary text-sm">Endereço</h3>
                <p className="text-ink-secondary text-sm mt-0.5 leading-relaxed">
                  Av. Norma Valério Corrêa, 316 — Jardim Botânico
                  <br />
                  Ribeirão Preto - SP, 14021-614
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-surface-elevated border border-white/10 text-champagne shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="font-medium text-ink-primary text-sm">Horário de Atendimento</h3>
                <p className="text-ink-secondary text-sm mt-0.5 leading-relaxed">
                  Segunda a Sexta: 09h às 19h
                  <br />
                  Sábado: 09h às 13h (ou atendimento privativo sob agendamento)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-surface-elevated border border-white/10 text-champagne shrink-0">
                <Coffee size={20} />
              </div>
              <div>
                <h3 className="font-medium text-ink-primary text-sm">Concierge & Recepção</h3>
                <p className="text-ink-secondary text-sm mt-0.5 leading-relaxed">
                  Estacionamento próprio e atendimento personalizado para clientes e arquitetos parceiros.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/5516997908686?text=Olá! Gostaria de agendar um café e visita guiada ao showroom da Nexa."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLead('visit_section')}
              className="w-full sm:w-auto px-8 py-4 bg-ink-primary hover:bg-champagne-light text-surface-base font-semibold text-xs uppercase tracking-[0.18em] transition-colors inline-flex items-center justify-center gap-2 group"
            >
              <span>Agendar Visita</span>
              <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Avenida+Norma+Valério+Corrêa+316+Ribeirão+Preto+SP"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackFindLocation()}
              className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/5 text-ink-primary border border-white/20 hover:border-ink-primary font-medium text-xs uppercase tracking-[0.18em] transition-colors inline-flex items-center justify-center"
            >
              Abrir no Google Maps
            </a>
          </div>
        </motion.div>

        {/* Map Frame */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '200px' }}
          onViewportEnter={() => setLoadIframe(true)}
          transition={{ duration: 0.5 }}
          className="relative aspect-square sm:aspect-[4/3] lg:aspect-square rounded-sm overflow-hidden bg-surface-elevated border border-white/10 p-2"
        >
          <div className="w-full h-full overflow-hidden bg-surface-base relative flex items-center justify-center">
            {!loadIframe && (
              <div className="flex flex-col items-center gap-3 text-ink-secondary text-xs">
                <MapPin size={32} className="text-champagne" />
                <span>Carregando mapa do showroom...</span>
              </div>
            )}
            {loadIframe && (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.141505342417!2d-47.80368492473815!3d-21.21531698048256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b9be938f97e69b%3A0x6d9f9c7e8f97e69b!2sAv.%20Norma%20Val%C3%A9rio%20Corr%C3%AAa%2C%20316%20-%20Jardim%20Bot%C3%A2nico%2C%20Ribeir%C3%A3o%20Preto%20-%20SP%2C%2014021-614!5e0!3m2!1spt-BR!2sbr!4v1712089451000!5m2!1spt-BR!2sbr"
                className="w-full h-full border-0 opacity-85 grayscale invert contrast-[1.15] brightness-[0.85] hover:grayscale-0 hover:invert-0 hover:contrast-100 hover:brightness-100 transition-all duration-700 absolute inset-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Nexa Interiores — Av. Norma Valério Corrêa, 316, Ribeirão Preto"
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
