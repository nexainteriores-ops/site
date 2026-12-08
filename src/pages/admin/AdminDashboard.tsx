import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  MessageSquare, 
  Package, 
  Users, 
  ArrowUpRight, 
  Sparkles, 
  Store, 
  Plus, 
  Clock, 
  MapPin,
  ChevronRight
} from 'lucide-react';
import { nexaStore, formatBRL } from '../../lib/store';
import { Lead, MetaConversation, Product } from '../../types';

export const AdminDashboard: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [conversations, setConversations] = useState<MetaConversation[]>([]);

  useEffect(() => {
    setLeads(nexaStore.getLeads());
    setProducts(nexaStore.getProducts());
    setConversations(nexaStore.getConversations());

    const handleUpdate = () => {
      setLeads(nexaStore.getLeads());
      setProducts(nexaStore.getProducts());
      setConversations(nexaStore.getConversations());
    };

    window.addEventListener('nexa-store-update', handleUpdate);
    return () => window.removeEventListener('nexa-store-update', handleUpdate);
  }, []);

  const totalPipeline = leads
    .filter(l => l.stage !== 'closed')
    .reduce((acc, l) => acc + l.estimatedValue, 0);

  const readyDeliveryCount = products.filter(p => p.isReadyDelivery).length;
  const unreadConversations = conversations.filter(c => c.unreadCount > 0).length;
  const architects = nexaStore.getArchitects();
  const totalRTEarned = architects.reduce((acc, a) => acc + a.rtEarned, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0E1714] via-[#0A120F] to-[#121B17] border border-[#D4AF37]/25 p-6 sm:p-8 shadow-2xl">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#D4AF37]/10 blur-[80px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles size={13} />
              <span>Painel Executivo • Ribeirão Preto</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Visão Operacional Nexa Interiores
            </h1>
            <p className="text-stone-400 text-sm mt-2 max-w-2xl leading-relaxed">
              Controle centralizado da vitrine de alto padrão, conversas integradas da Meta (WhatsApp e Instagram) e pipeline de vendas para residências de luxo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/admin/inventory"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black font-semibold text-xs sm:text-sm hover:brightness-110 shadow-lg shadow-[#D4AF37]/20 transition-all"
            >
              <Plus size={16} />
              <span>Novo Produto</span>
            </Link>
            <Link
              to="/admin/inbox"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700/80 text-white font-medium text-xs sm:text-sm transition-all"
            >
              <MessageSquare size={16} className="text-[#D4AF37]" />
              <span>Abrir Meta Inbox</span>
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* KPI 1 */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#090F0C] border border-stone-800/80 shadow-lg relative overflow-hidden group hover:border-[#D4AF37]/30 transition-all">
          <div className="flex items-center justify-between text-stone-400 mb-3">
            <span className="text-xs uppercase tracking-wider font-semibold">Pipeline Ativo</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <TrendingUp size={18} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-bold text-white">
            {formatBRL(totalPipeline)}
          </p>
          <p className="text-xs text-stone-400 mt-2 flex items-center gap-1">
            <span className="text-emerald-400 font-medium">{leads.filter(l => l.stage !== 'closed').length} clientes</span> em negociação
          </p>
        </div>

        {/* KPI 2 */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#090F0C] border border-stone-800/80 shadow-lg relative overflow-hidden group hover:border-[#D4AF37]/30 transition-all">
          <div className="flex items-center justify-between text-stone-400 mb-3">
            <span className="text-xs uppercase tracking-wider font-semibold">Meta Inbox</span>
            <div className="p-2 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
              <MessageSquare size={18} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-bold text-white">
            {conversations.length} conversas
          </p>
          <p className="text-xs text-stone-400 mt-2 flex items-center gap-1">
            <span className={unreadConversations > 0 ? "text-[#D4AF37] font-bold" : "text-stone-400"}>
              {unreadConversations} aguardando resposta
            </span>
          </p>
        </div>

        {/* KPI 3 */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#090F0C] border border-stone-800/80 shadow-lg relative overflow-hidden group hover:border-[#D4AF37]/30 transition-all">
          <div className="flex items-center justify-between text-stone-400 mb-3">
            <span className="text-xs uppercase tracking-wider font-semibold">Showroom & Estoque</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Store size={18} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-bold text-white">
            {readyDeliveryCount} peças
          </p>
          <p className="text-xs text-stone-400 mt-2">
            Pronta-entrega no showroom ({products.length} no catálogo)
          </p>
        </div>

        {/* KPI 4 */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#090F0C] border border-stone-800/80 shadow-lg relative overflow-hidden group hover:border-[#D4AF37]/30 transition-all">
          <div className="flex items-center justify-between text-stone-400 mb-3">
            <span className="text-xs uppercase tracking-wider font-semibold">RT Parceiros</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Users size={18} />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-bold text-white">
            {formatBRL(totalRTEarned)}
          </p>
          <p className="text-xs text-stone-400 mt-2">
            {architects.length} escritórios parceiros ativos
          </p>
        </div>
      </div>

      {/* Two Column Grid: Recent Meta Inbox + High-End Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Recent Conversations */}
        <div className="p-6 rounded-2xl bg-[#090F0C] border border-stone-800/80">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-display font-bold text-white">Últimas Mensagens (Meta Inbox)</h2>
              <p className="text-xs text-stone-400">WhatsApp e Instagram Direct unificados</p>
            </div>
            <Link to="/admin/inbox" className="text-xs font-semibold text-[#D4AF37] hover:underline flex items-center gap-1">
              Ver todas <ChevronRight size={14} />
            </Link>
          </div>

          <div className="space-y-3">
            {conversations.slice(0, 3).map((conv) => (
              <Link
                key={conv.id}
                to="/admin/inbox"
                className="flex items-start justify-between p-3.5 rounded-xl bg-stone-900/40 hover:bg-stone-900/80 border border-stone-800/60 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${
                    conv.channel === 'whatsapp' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-pink-950 text-pink-400 border border-pink-800'
                  }`}>
                    {conv.channel === 'whatsapp' ? 'WA' : 'IG'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white">{conv.customerName}</p>
                      {conv.unreadCount > 0 && (
                        <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                      )}
                    </div>
                    <p className="text-xs text-stone-400 line-clamp-1 mt-0.5">{conv.lastMessageText}</p>
                    {conv.contextProduct && (
                      <span className="inline-block text-[10px] text-[#D4AF37] mt-1 bg-[#D4AF37]/10 px-2 py-0.5 rounded">
                        Interesse: {conv.contextProduct.name}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-[11px] text-stone-500 whitespace-nowrap">{conv.lastMessageTimestamp}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* High-End CRM Leads */}
        <div className="p-6 rounded-2xl bg-[#090F0C] border border-stone-800/80">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-display font-bold text-white">Pipeline de Clientes VIP</h2>
              <p className="text-xs text-stone-400">Oportunidades em aberto em Ribeirão Preto</p>
            </div>
            <Link to="/admin/crm" className="text-xs font-semibold text-[#D4AF37] hover:underline flex items-center gap-1">
              Ver Kanban <ChevronRight size={14} />
            </Link>
          </div>

          <div className="space-y-3">
            {leads.slice(0, 3).map((lead) => (
              <div
                key={lead.id}
                className="p-3.5 rounded-xl bg-stone-900/40 border border-stone-800/60 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-white">{lead.name}</p>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-stone-800 text-stone-300 border border-stone-700">
                      {lead.neighborhood || lead.city}
                    </span>
                  </div>
                  <p className="text-xs text-stone-400 mt-1">
                    Peças: {lead.productInterests.join(', ')}
                  </p>
                  {lead.architectName && (
                    <p className="text-[10px] text-purple-400 mt-0.5">
                      Arquiteto: {lead.architectName}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#F9E498] font-display">
                    {formatBRL(lead.estimatedValue)}
                  </p>
                  <span className="text-[10px] uppercase font-bold text-emerald-400">
                    {lead.stage.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
