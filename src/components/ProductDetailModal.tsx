import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  MessageCircle,
  ShieldCheck,
  Truck,
  CreditCard,
  QrCode,
  ArrowLeft,
} from 'lucide-react';
import { Product, ProductVariation } from '../types';
import { formatBRL, nexaStore } from '../lib/store';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedFabric, setSelectedFabric] = useState<ProductVariation | undefined>(undefined);
  const [selectedFinish, setSelectedFinish] = useState<ProductVariation | undefined>(undefined);
  const [showCheckout, setShowCheckout] = useState(false);

  // Sync variation states whenever product changes
  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0] || '');
      setSelectedFabric(product.fabrics[0]);
      setSelectedFinish(product.finishes[0]);
      setShowCheckout(false);
    }
  }, [product?.id]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!product) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  const calculateTotal = () => {
    if (!product) return 0;
    let total = product.price;
    if (selectedFabric?.extraPrice) total += selectedFabric.extraPrice;
    if (selectedFinish?.extraPrice) total += selectedFinish.extraPrice;
    return total;
  };

  const handleConciergeWhatsApp = () => {
    if (!product) return;
    nexaStore.startConciergeChat(product, selectedFabric?.name, selectedFinish?.name);

    const text =
      `Olá! Estive apreciando o *${product.name}* no site da Nexa Interiores.\n` +
      `• Categoria: ${product.categoryLabel}\n` +
      (selectedFabric ? `• Tecido Selecionado: ${selectedFabric.name}\n` : '') +
      (selectedFinish ? `• Acabamento: ${selectedFinish.name}\n` : '') +
      (product.dimensions.text ? `• Dimensões: ${product.dimensions.text}\n` : '') +
      `\nGostaria de consultar as opções de entrega para minha residência em Ribeirão Preto e agendar um atendimento exclusivo.`;

    const url = `https://wa.me/5516997908686?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="product-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-surface-overlay border border-white/15 rounded-sm overflow-hidden shadow-2xl flex flex-col md:flex-row text-ink-primary my-auto max-h-[92vh]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 bg-surface-base/80 hover:bg-surface-base text-ink-secondary hover:text-ink-primary border border-white/15 transition-colors cursor-pointer"
              aria-label="Fechar detalhes do produto"
            >
              <X size={18} />
            </button>

            {/* Left Column: Visual Gallery */}
            <div className="md:w-1/2 bg-surface-base p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
              <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-surface-elevated">
                <img
                  src={selectedImage || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] px-3 py-1.5 bg-surface-base/90 text-ink-primary border border-white/15 backdrop-blur-sm">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        product.isReadyDelivery ? 'bg-champagne' : 'bg-ink-secondary'
                      }`}
                    />
                    <span>
                      {product.isReadyDelivery
                        ? 'Pronta-Entrega • Showroom'
                        : `Sob Encomenda • ${product.deliveryTimeDays} dias`}
                    </span>
                  </span>
                </div>
              </div>

              {/* Thumbnail Switcher */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-3 mt-4">
                  {product.images.map((img, i) => (
                    <button
                      type="button"
                      key={img + i}
                      onClick={() => setSelectedImage(img)}
                      aria-label={`Ver imagem ${i + 1} de ${product.name}`}
                      className={`w-16 h-16 overflow-hidden border transition-all cursor-pointer ${
                        selectedImage === img
                          ? 'border-champagne opacity-100'
                          : 'border-white/10 opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Quality Seals */}
              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-4 text-xs text-ink-secondary">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={15} className="text-champagne shrink-0" />
                  <span>Madeira certificada e alta costura</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Truck size={15} className="text-champagne shrink-0" />
                  <span>Entrega e montagem própria em RP</span>
                </div>
              </div>
            </div>

            {/* Right Column: Customizer & Checkout */}
            <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between space-y-6">
              {!showCheckout ? (
                <>
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-champagne block mb-2">
                      {product.categoryLabel}
                    </span>

                    <h2
                      id="product-modal-title"
                      className="text-2xl sm:text-3xl font-serif font-medium text-ink-primary tracking-tight"
                    >
                      {product.name}
                    </h2>

                    <p className="text-sm text-ink-secondary mt-3 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mt-5 p-4 bg-surface-elevated border border-white/10 flex items-baseline justify-between gap-4">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted block mb-1">
                          Investimento
                        </span>
                        <p className="text-2xl font-serif font-medium text-champagne-light">
                          {formatBRL(calculateTotal())}
                        </p>
                      </div>
                      <span className="text-xs text-ink-secondary">
                        ou até 12x de {formatBRL(calculateTotal() / 12)}
                      </span>
                    </div>
                  </div>

                  {/* Fabric Selector */}
                  {product.fabrics.length > 0 && (
                    <div>
                      <div className="mb-2.5 text-xs text-ink-secondary">
                        Revestimento:{' '}
                        <strong className="text-ink-primary font-medium">
                          {selectedFabric?.name}
                        </strong>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {product.fabrics.map((f) => (
                          <button
                            type="button"
                            key={f.id}
                            onClick={() => setSelectedFabric(f)}
                            aria-pressed={selectedFabric?.id === f.id}
                            className={`p-2.5 border text-left text-xs transition-colors flex items-center gap-2.5 cursor-pointer ${
                              selectedFabric?.id === f.id
                                ? 'border-champagne bg-champagne/10 text-ink-primary'
                                : 'border-white/10 bg-surface-elevated text-ink-secondary hover:border-white/25'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0"
                              style={{ backgroundColor: f.previewColor || '#ccc' }}
                            />
                            <span className="truncate">{f.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Finish Selector */}
                  {product.finishes.length > 0 && (
                    <div>
                      <div className="mb-2.5 text-xs text-ink-secondary">
                        Acabamento:{' '}
                        <strong className="text-ink-primary font-medium">
                          {selectedFinish?.name}
                        </strong>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {product.finishes.map((fn) => (
                          <button
                            type="button"
                            key={fn.id}
                            onClick={() => setSelectedFinish(fn)}
                            aria-pressed={selectedFinish?.id === fn.id}
                            className={`p-2.5 border text-left text-xs transition-colors flex items-center gap-2.5 cursor-pointer ${
                              selectedFinish?.id === fn.id
                                ? 'border-champagne bg-champagne/10 text-ink-primary'
                                : 'border-white/10 bg-surface-elevated text-ink-secondary hover:border-white/25'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0"
                              style={{ backgroundColor: fn.previewColor || '#999' }}
                            />
                            <span className="truncate">{fn.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Dimensions */}
                  {product.dimensions.text && (
                    <div className="px-4 py-3 bg-surface-elevated border border-white/10 text-xs">
                      <span className="text-ink-muted uppercase tracking-[0.15em] mr-2">
                        Dimensões:
                      </span>
                      <span className="text-ink-primary">{product.dimensions.text}</span>
                    </div>
                  )}

                  {/* Action CTAs */}
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <button
                      type="button"
                      onClick={handleConciergeWhatsApp}
                      className="w-full py-3.5 px-6 bg-ink-primary hover:bg-champagne-light text-surface-base font-semibold text-xs uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
                    >
                      <MessageCircle size={16} />
                      <span>Personalizar com Concierge</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowCheckout(true)}
                      className="w-full py-3.5 px-6 bg-transparent hover:bg-white/5 border border-white/20 hover:border-champagne text-ink-primary font-medium text-xs uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
                    >
                      <CreditCard size={15} className="text-champagne" />
                      <span>Reservar ou Comprar Online</span>
                    </button>
                  </div>
                </>
              ) : (
                /* Instant VIP Checkout View */
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <h3 className="font-serif font-medium text-ink-primary text-2xl">
                      Reserva & Pagamento
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      className="text-xs text-champagne hover:text-champagne-light inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft size={14} />
                      <span>Voltar</span>
                    </button>
                  </div>

                  <div className="p-4 bg-surface-elevated border border-white/10 text-xs space-y-2.5">
                    <div className="flex justify-between text-ink-primary">
                      <span>{product.name}</span>
                      <span className="font-semibold">{formatBRL(calculateTotal())}</span>
                    </div>
                    {(selectedFabric || selectedFinish) && (
                      <div className="text-ink-secondary">
                        {[selectedFabric?.name, selectedFinish?.name].filter(Boolean).join(' • ')}
                      </div>
                    )}
                    <div className="flex justify-between items-baseline text-ink-primary pt-3 border-t border-white/10">
                      <span className="text-ink-secondary">À vista no Pix (5% de desconto)</span>
                      <span className="text-lg font-serif font-medium text-champagne-light">
                        {formatBRL(calculateTotal() * 0.95)}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 bg-surface-base border border-champagne/30 text-center space-y-3">
                    <div className="w-11 h-11 bg-champagne/10 text-champagne flex items-center justify-center mx-auto border border-champagne/25">
                      <QrCode size={22} />
                    </div>
                    <h4 className="font-medium text-ink-primary text-sm">
                      Chave Pix Oficial Nexa Interiores
                    </h4>
                    <div className="p-3 bg-surface-elevated border border-white/10 font-mono text-xs text-champagne-light select-all">
                      financeiro@nexainteriores.com.br
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      Após o Pix — ou para parcelamento em até 12x com link seguro da loja — fale diretamente com nosso concierge.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleConciergeWhatsApp}
                    className="w-full py-3.5 px-6 bg-ink-primary hover:bg-champagne-light text-surface-base font-semibold text-xs uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <MessageCircle size={16} />
                    <span>Enviar Comprovante ou Solicitar Link</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
