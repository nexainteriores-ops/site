import { Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-12 md:py-16 px-6 border-t border-white/5 relative z-0 overflow-hidden">
      <div 
        className="absolute inset-0 -z-10"
        style={{ 
          backgroundImage: "url('/images/textura.webp')",
          backgroundSize: "800px auto",
          backgroundRepeat: "repeat",
          backgroundPosition: "center",
        }}
      />
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="text-center md:text-left">
          <div className="mb-4 flex items-center justify-center md:justify-start h-20 py-2">
            <img 
              src="/logo.png" 
              alt="Nexa Interiores" 
              className="h-full w-auto object-cover" 
              style={{
                maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 35%, transparent 90%)',
                WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 35%, transparent 90%)'
              }}
            />
          </div>
          <p className="text-white/60 text-sm max-w-xs">
            A melhor loja de móveis de alto padrão em Ribeirão Preto. Design de interiores premium, móveis de luxo e mobiliário exclusivo para sua casa.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-8 text-sm">
          <div className="flex flex-col gap-2">
            <span className="text-[#D4AF37] font-semibold tracking-wider text-xs uppercase font-display">Institucional</span>
            <a href="/about" className="text-white/60 hover:text-white transition-colors">Sobre Nós</a>
            <a href="/contact" className="text-white/60 hover:text-white transition-colors">Contato & Showroom</a>
            <a href="/privacy" className="text-white/60 hover:text-white transition-colors">Política de Privacidade</a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[#D4AF37] font-semibold tracking-wider text-xs uppercase font-display">Desenvolvedores & Agentes</span>
            <a href="/docs" className="text-white/60 hover:text-white transition-colors">Documentação da API</a>
            <a href="/openapi.json" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">OpenAPI Spec (JSON)</a>
            <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">Guia para LLMs (llms.txt)</a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[#D4AF37] font-semibold tracking-wider text-xs uppercase font-display">Canais Oficiais</span>
            <a 
              href="https://instagram.com/nexainteriores" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Instagram size={14} />
              Instagram
            </a>
            <a 
              href="https://wa.me/5516997908686" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
            >
              WhatsApp: (16) 99790-8686
            </a>
            <span className="text-white/40 text-xs max-w-[200px]">
              Av. Norma Valério Corrêa, 316 - Ribeirão Preto, SP
            </span>
          </div>
        </div>

        <div className="text-white/60 text-xs text-center md:text-right">
          © 2026 Nexa Interiores. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};
