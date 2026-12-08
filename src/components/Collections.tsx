import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useState, useEffect, KeyboardEvent } from 'react';
import { trackViewContent, trackInstagramClick } from '../lib/fbPixel';
import { nexaStore, formatBRL } from '../lib/store';
import { Product } from '../types';
import { ProductDetailModal } from './ProductDetailModal';

const CATEGORY_TABS: { key: string; label: string }[] = [
  { key: 'all', label: 'Coleção Completa' },
  { key: 'sofas', label: 'Sofás' },
  { key: 'poltronas', label: 'Poltronas' },
  { key: 'salas-de-jantar', label: 'Salas de Jantar' },
  { key: 'mesas', label: 'Mesas' },
  { key: 'cadeiras', label: 'Cadeiras' },
  { key: 'decoracao', label: 'Decoração' },
];

interface CollectionsProps {
  activeCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export const Collections = ({
  activeCategory: controlledCategory,
  onCategoryChange,
}: CollectionsProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [internalCategory, setInternalCategory] = useState<string>('all');
  const [onlyReadyDelivery, setOnlyReadyDelivery] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const activeCategory = controlledCategory ?? internalCategory;
  const setActiveCategory = (category: string) => {
    if (onCategoryChange) {
      onCategoryChange(category);
    } else {
      setInternalCategory(category);
    }
  };

  useEffect(() => {
    setProducts(nexaStore.getProducts());
    const handleUpdate = () => setProducts(nexaStore.getProducts());
    window.addEventListener('nexa-store-update', handleUpdate);
    return () => window.removeEventListener('nexa-store-update', handleUpdate);
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchesCat = activeCategory === 'all' || p.category === activeCategory;
    const matchesReady = !onlyReadyDelivery || p.isReadyDelivery;
    return matchesCat && matchesReady;
  });

  const handleOpenProduct = (product: Product) => {
    trackViewContent(product.name, product.category);
    setSelectedProduct(product);
  };

  const handleCardKeyDown = (e: KeyboardEvent<HTMLDivElement>, product: Product) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenProduct(product);
    }
  };

  return (
    <section
      id="colecoes"
      className="py-24 md:py-32 px-4 sm:px-6 bg-surface-base border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-champagne block mb-4">
              Catálogo Autoral
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-medium tracking-tight text-ink-primary leading-[1.1]">
              Mobiliário selecionado <br />
              <span className="italic font-normal text-champagne-light">
                direto das maiores feiras mundiais.
              </span>
            </h2>
            <p className="text-ink-secondary text-sm sm:text-base mt-5 leading-relaxed max-w-[60ch]">
              Peças em linhos nobres, couros legítimos e mármores naturais. Consulte disponibilidade imediata em nosso showroom em Ribeirão Preto ou personalize medidas e acabamentos com nosso concierge.
            </p>
          </div>

          <a
            href="https://instagram.com/nexainteriores"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInstagramClick()}
            className="inline-flex items-center gap-2.5 text-ink-secondary hover:text-ink-primary transition-colors group text-xs uppercase tracking-[0.18em] pb-1 border-b border-white/20 hover:border-champagne self-start lg:self-end"
          >
            <span>Ver acervo no Instagram</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Category Filter Tabs & Showroom Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrar catálogo por categoria"
            className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.key;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  key={tab.key}
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.16em] whitespace-nowrap transition-colors border cursor-pointer ${
                    isActive
                      ? 'bg-ink-primary text-surface-base border-ink-primary font-semibold'
                      : 'bg-transparent text-ink-secondary hover:text-ink-primary border-white/10 hover:border-white/25'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-pressed={onlyReadyDelivery}
            onClick={() => setOnlyReadyDelivery(!onlyReadyDelivery)}
            className={`inline-flex items-center gap-2.5 px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors self-start md:self-auto border cursor-pointer ${
              onlyReadyDelivery
                ? 'bg-champagne/15 text-champagne-light border-champagne/50'
                : 'bg-transparent text-ink-secondary border-white/10 hover:border-white/25 hover:text-ink-primary'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                onlyReadyDelivery ? 'bg-champagne' : 'bg-ink-muted'
              }`}
            />
            <span>Pronta-Entrega Showroom</span>
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              role="button"
              tabIndex={0}
              aria-label={`Ver detalhes e personalizar ${product.name}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              onClick={() => handleOpenProduct(product)}
              onKeyDown={(e) => handleCardKeyDown(e, product)}
              className="group relative rounded-sm overflow-hidden bg-surface-elevated border border-white/10 hover:border-champagne/50 cursor-pointer transition-colors duration-300 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-base">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-elevated/70 via-transparent to-transparent" />

                {/* Restrained Quiet-Luxury Availability Tag */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] px-2.5 py-1 bg-surface-base/85 text-ink-primary border border-white/15 backdrop-blur-sm">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        product.isReadyDelivery ? 'bg-champagne' : 'bg-ink-secondary'
                      }`}
                    />
                    <span>
                      {product.isReadyDelivery ? 'Showroom' : 'Sob Encomenda'}
                    </span>
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <span className="text-[11px] uppercase font-medium tracking-[0.2em] text-champagne block mb-1.5">
                    {product.categoryLabel}
                  </span>
                  <h3 className="text-xl font-serif font-medium text-ink-primary group-hover:text-champagne-light transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-ink-secondary mt-2 line-clamp-2 leading-relaxed">
                    {product.tagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-end justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-ink-muted block mb-0.5">
                      A partir de
                    </span>
                    <span className="text-lg font-serif font-medium text-ink-primary">
                      {formatBRL(product.price)}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-champagne group-hover:translate-x-1 transition-transform">
                    <span>Detalhes</span>
                    <ChevronRight size={15} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="py-20 text-center space-y-4 border border-white/10 bg-surface-elevated">
            <p className="text-ink-secondary text-sm">
              Nenhuma peça encontrada com os filtros selecionados.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setOnlyReadyDelivery(false);
              }}
              className="text-xs uppercase tracking-[0.18em] text-champagne hover:text-champagne-light underline underline-offset-4 cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};
