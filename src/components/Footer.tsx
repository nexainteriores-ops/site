import { Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-16 md:py-20 px-6 bg-surface-elevated border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
          {/* Brand Column */}
          <div className="space-y-4 max-w-xs">
            <img
              src="/logo.webp"
              alt="Nexa Interiores"
              className="h-10 w-auto object-contain"
              loading="lazy"
            />
            <p className="text-ink-secondary text-sm leading-relaxed">
              Mobiliário de alto padrão e curadoria privativa de interiores em Ribeirão Preto. Peças exclusivas direto das maiores feiras de design.
            </p>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-sm w-full lg:w-auto">
            <div className="flex flex-col gap-2.5">
              <span className="text-champagne font-medium tracking-[0.22em] text-[11px] uppercase mb-1">
                Institucional
              </span>
              <a href="/about" className="text-ink-secondary hover:text-ink-primary transition-colors">
                Sobre Nós
              </a>
              <a href="/contact" className="text-ink-secondary hover:text-ink-primary transition-colors">
                Contato & Showroom
              </a>
              <a href="/privacy" className="text-ink-secondary hover:text-ink-primary transition-colors">
                Política de Privacidade
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-champagne font-medium tracking-[0.22em] text-[11px] uppercase mb-1">
                Recursos
              </span>
              <a href="/docs" className="text-ink-secondary hover:text-ink-primary transition-colors">
                Documentação da API
              </a>
              <a
                href="/openapi.json"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary hover:text-ink-primary transition-colors"
              >
                OpenAPI Spec
              </a>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary hover:text-ink-primary transition-colors"
              >
                Guia para LLMs
              </a>
              <a href="/admin" className="text-ink-muted hover:text-champagne transition-colors text-xs pt-1">
                Área Administrativa
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-champagne font-medium tracking-[0.22em] text-[11px] uppercase mb-1">
                Canais Oficiais
              </span>
              <a
                href="https://instagram.com/nexainteriores"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary hover:text-ink-primary transition-colors inline-flex items-center gap-2"
              >
                <Instagram size={14} />
                <span>@nexainteriores</span>
              </a>
              <a
                href="https://wa.me/5516997908686"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary hover:text-ink-primary transition-colors"
              >
                WhatsApp: (16) 99790-8686
              </a>
              <span className="text-ink-muted text-xs leading-relaxed max-w-[220px]">
                Av. Norma Valério Corrêa, 316 — Jardim Botânico, Ribeirão Preto, SP
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <span>© 2026 Nexa Interiores. Todos os direitos reservados.</span>
          <span>Ribeirão Preto • São Paulo</span>
        </div>
      </div>
    </footer>
  );
};
