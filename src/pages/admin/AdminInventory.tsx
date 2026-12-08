import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  CheckCircle2, 
  Store, 
  Clock, 
  Image as ImageIcon,
  X,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { nexaStore, formatBRL } from '../../lib/store';
import { Product, ProductCategory } from '../../types';

const CATEGORIES: { key: string; label: string }[] = [
  { key: 'all', label: 'Todas as Categorias' },
  { key: 'sofas', label: 'Sofás' },
  { key: 'poltronas', label: 'Poltronas' },
  { key: 'salas-de-jantar', label: 'Salas de Jantar' },
  { key: 'mesas', label: 'Mesas' },
  { key: 'cadeiras', label: 'Cadeiras' },
  { key: 'decoracao', label: 'Decoração' }
];

export const AdminInventory: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [readyFilter, setReadyFilter] = useState<'all' | 'ready' | 'order'>('all');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('sofas');
  const [price, setPrice] = useState('32000');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [dimensionsText, setDimensionsText] = useState('280 x 115 x 85 cm');
  const [imageUrl, setImageUrl] = useState('/images/sofas/s1.webp');
  const [isReadyDelivery, setIsReadyDelivery] = useState(true);
  const [featured, setFeatured] = useState(true);
  const [stockCount, setStockCount] = useState(1);

  useEffect(() => {
    setProducts(nexaStore.getProducts());
    const handleUpdate = () => setProducts(nexaStore.getProducts());
    window.addEventListener('nexa-store-update', handleUpdate);
    return () => window.removeEventListener('nexa-store-update', handleUpdate);
  }, []);

  const openCreateModal = () => {
    setEditingProduct(null);
    setName('');
    setCategory('sofas');
    setPrice('28000');
    setTagline('Design contemporâneo com acabamento de alto padrão');
    setDescription('Peça com estrutura robusta em madeira nobre e revestimento refinado.');
    setDimensionsText('280 x 115 x 85 cm');
    setImageUrl('/images/sofas/s1.webp');
    setIsReadyDelivery(true);
    setFeatured(true);
    setStockCount(1);
    setIsModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setCategory(p.category);
    setPrice(p.price.toString());
    setTagline(p.tagline);
    setDescription(p.description);
    setDimensionsText(p.dimensions.text || '');
    setImageUrl(p.images[0] || '/images/sofas/s1.webp');
    setIsReadyDelivery(p.isReadyDelivery);
    setFeatured(p.featured);
    setStockCount(p.stockCount);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, productName: string) => {
    if (confirm(`Tem certeza que deseja remover "${productName}" do catálogo?`)) {
      nexaStore.deleteProduct(id);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const catLabel = CATEGORIES.find(c => c.key === category)?.label || 'Mobiliário';

    const productData: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      name: name.trim(),
      category,
      categoryLabel: catLabel,
      tagline: tagline.trim(),
      description: description.trim(),
      price: parseFloat(price) || 0,
      images: [imageUrl.trim()],
      dimensions: { text: dimensionsText.trim() },
      isReadyDelivery,
      deliveryTimeDays: isReadyDelivery ? 0 : 35,
      featured,
      stockCount: Number(stockCount) || 1,
      fabrics: editingProduct?.fabrics || [
        { id: 'f1', name: 'Linho Belga Cru', type: 'fabric', previewColor: '#E6E2D8' },
        { id: 'f2', name: 'Bouclé Off-White', type: 'fabric', previewColor: '#F5F5F0' }
      ],
      finishes: editingProduct?.finishes || [
        { id: 'fn1', name: 'Carvalho Natural', type: 'finish', previewColor: '#BCA47B' },
        { id: 'fn2', name: 'Latão Dourado', type: 'finish', previewColor: '#D4AF37' }
      ],
      sizes: editingProduct?.sizes || ['Padrão'],
      specs: editingProduct?.specs || [{ label: 'Estrutura', value: 'Madeira Maciça Certificada' }]
    };

    nexaStore.saveProduct(productData);
    setIsModalOpen(false);
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                          p.categoryLabel.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    const matchesReady = readyFilter === 'all' || 
                         (readyFilter === 'ready' && p.isReadyDelivery) ||
                         (readyFilter === 'order' && !p.isReadyDelivery);
    return matchesSearch && matchesCat && matchesReady;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white flex items-center gap-2">
            <span>Inventário & Catálogo de Luxo</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 font-sans">
              PIM Integrado
            </span>
          </h1>
          <p className="text-xs text-stone-400 mt-1">
            Gestão de peças do showroom na Av. Norma Valério Corrêa e encomendas fabris.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black font-semibold text-xs sm:text-sm hover:brightness-110 shadow-lg shadow-[#D4AF37]/20 transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Cadastrar Móvel</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-[#090F0C] border border-stone-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
          <input
            type="text"
            placeholder="Buscar por nome do móvel ou categoria..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-9 pr-3 py-2.5 text-white placeholder-stone-500 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D4AF37]"
          >
            {CATEGORIES.map(c => (
              <option key={c.key} value={c.key}>{c.label}</option>
            ))}
          </select>

          {/* Availability Toggle */}
          <select
            value={readyFilter}
            onChange={(e) => setReadyFilter(e.target.value as any)}
            className="bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="all">Todas as Disponibilidades</option>
            <option value="ready">Pronta-Entrega Showroom</option>
            <option value="order">Sob Encomenda</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group rounded-2xl bg-[#090F0C] border border-stone-800/80 hover:border-[#D4AF37]/50 overflow-hidden shadow-lg transition-all flex flex-col"
          >
            {/* Image Preview with Badges */}
            <div className="relative aspect-[4/3] bg-stone-950 overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                {product.isReadyDelivery ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/90 text-black shadow-md backdrop-blur-sm">
                    <Store size={11} />
                    <span>Showroom</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-stone-900/90 text-stone-300 border border-stone-700 backdrop-blur-sm">
                    <Clock size={11} />
                    <span>Sob Encomenda</span>
                  </span>
                )}
                {product.featured && (
                  <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#D4AF37] text-black">
                    Destaque
                  </span>
                )}
              </div>
            </div>

            {/* Product Meta */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider block mb-1">
                  {product.categoryLabel}
                </span>
                <h3 className="font-display font-semibold text-white text-sm line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-xs text-stone-400 mt-1 line-clamp-2 leading-relaxed">
                  {product.tagline}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-500 block">Preço de Tabela</span>
                  <p className="text-base font-bold text-[#F9E498] font-display">
                    {formatBRL(product.price)}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(product)}
                    className="p-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-[#D4AF37] transition-all"
                    title="Editar produto"
                  >
                    <Edit size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(product.id, product.name)}
                    className="p-2 rounded-lg bg-stone-900 hover:bg-red-950/60 text-stone-300 hover:text-red-400 transition-all"
                    title="Excluir produto"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-16 text-center text-stone-500 text-sm">
          Nenhum móvel encontrado com os filtros selecionados.
        </div>
      )}

      {/* Edit / Create Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#0C1210] border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-5 top-5 text-stone-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-display font-bold text-white mb-1">
              {editingProduct ? 'Editar Móvel de Luxo' : 'Cadastrar Novo Móvel no Catálogo'}
            </h2>
            <p className="text-xs text-stone-400 mb-6">
              As alterações atualizam a vitrine do site imediatamente.
            </p>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Nome do Móvel *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Sofá Living Grand Milano"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">Categoria *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="sofas">Sofás de Alto Padrão</option>
                    <option value="poltronas">Poltronas de Design</option>
                    <option value="salas-de-jantar">Salas de Jantar de Luxo</option>
                    <option value="mesas">Mesas de Centro e Apoio</option>
                    <option value="cadeiras">Cadeiras de Design</option>
                    <option value="decoracao">Objetos de Decoração</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Preço Sugerido (R$) *</label>
                  <input
                    type="number"
                    required
                    placeholder="34800"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">Dimensões (Ex: Largura x Prof x Altura)</label>
                  <input
                    type="text"
                    placeholder="320 x 120 x 82 cm"
                    value={dimensionsText}
                    onChange={(e) => setDimensionsText(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Subtítulo / Frase de Efeito (Tagline)</label>
                <input
                  type="text"
                  placeholder="Ex: Linhas orgânicas fluidas e conforto escultural"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Descrição Editorial do Produto</label>
                <textarea
                  rows={3}
                  placeholder="Detalhes de marcenaria, espumas, origem das feiras internacionais..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Image Picker */}
              <div>
                <label className="block text-stone-300 font-medium mb-1">URL da Foto Principal (WebP / Alta Resolução)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="/images/sofas/s1.webp"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="flex-1 bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <div className="w-10 h-10 rounded-lg overflow-hidden border border-stone-700 shrink-0 bg-stone-950">
                    <img src={imageUrl} alt="" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="text-[10px] text-stone-500 mr-1">Sugestões locais:</span>
                  {['/images/sofas/s1.webp', '/images/poltronas/p1.webp', '/images/salas-de-jantar/m1.webp', '/images/mesas/m1.webp', '/images/cadeiras/c1.webp', '/images/decoracao/d1.webp'].map(url => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setImageUrl(url)}
                      className="text-[10px] bg-stone-900 hover:bg-stone-800 text-stone-400 px-2 py-0.5 rounded border border-stone-800"
                    >
                      {url.split('/')[2]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <label className="flex items-center gap-3 p-3 rounded-xl bg-stone-900/60 border border-stone-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isReadyDelivery}
                    onChange={(e) => setIsReadyDelivery(e.target.checked)}
                    className="w-4 h-4 rounded text-[#D4AF37] focus:ring-0 bg-stone-800 border-stone-700"
                  />
                  <div>
                    <span className="font-semibold text-white block">Pronta-Entrega no Showroom</span>
                    <span className="text-[10px] text-stone-400">Exposta na Av. Norma Valério Corrêa</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-stone-900/60 border border-stone-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-[#D4AF37] focus:ring-0 bg-stone-800 border-stone-700"
                  />
                  <div>
                    <span className="font-semibold text-white block">Destaque na Página Inicial</span>
                    <span className="text-[10px] text-stone-400">Exibir em evidência na curadoria</span>
                  </div>
                </label>
              </div>

              <div className="pt-4 border-t border-stone-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black font-semibold hover:brightness-110 shadow-lg shadow-[#D4AF37]/20"
                >
                  {editingProduct ? 'Salvar Alterações' : 'Publicar no Catálogo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
