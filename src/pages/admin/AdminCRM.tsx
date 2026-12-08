import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Kanban, 
  User, 
  Phone, 
  MapPin, 
  Clock, 
  DollarSign, 
  ChevronRight, 
  ChevronLeft,
  X,
  Sparkles,
  Building2,
  FileText
} from 'lucide-react';
import { nexaStore, formatBRL } from '../../lib/store';
import { Lead, LeadStage } from '../../types';

const STAGES: { key: LeadStage; title: string; color: string }[] = [
  { key: 'new', title: '1. Novo Contato', color: 'border-blue-500/50 bg-blue-500/10 text-blue-400' },
  { key: 'curation', title: '2. Curadoria de Peças', color: 'border-amber-500/50 bg-amber-500/10 text-amber-400' },
  { key: 'showroom_visit', title: '3. Visita Showroom', color: 'border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#D4AF37]' },
  { key: 'proposal', title: '4. Proposta Enviada', color: 'border-purple-500/50 bg-purple-500/10 text-purple-400' },
  { key: 'negotiation', title: '5. Negociação / Arq.', color: 'border-indigo-500/50 bg-indigo-500/10 text-indigo-400' },
  { key: 'closed', title: '6. Fechado / Ganho', color: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400' }
];

export const AdminCRM: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // New Lead Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [neighborhood, setNeighborhood] = useState('Condomínio Quinta do Golfe');
  const [estimatedValue, setEstimatedValue] = useState('45000');
  const [productInterests, setProductInterests] = useState('Sofá Modular Vesper');
  const [architectName, setArchitectName] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setLeads(nexaStore.getLeads());
    const handleUpdate = () => setLeads(nexaStore.getLeads());
    window.addEventListener('nexa-store-update', handleUpdate);
    return () => window.removeEventListener('nexa-store-update', handleUpdate);
  }, []);

  const moveStage = (leadId: string, currentStage: LeadStage, direction: 'next' | 'prev') => {
    const stageKeys = STAGES.map(s => s.key);
    const currentIndex = stageKeys.indexOf(currentStage);
    if (currentIndex < 0) return;

    const newIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
    if (newIndex >= 0 && newIndex < stageKeys.length) {
      nexaStore.updateLeadStage(leadId, stageKeys[newIndex]);
    }
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      city: 'Ribeirão Preto',
      neighborhood: neighborhood.trim(),
      stage: 'new',
      estimatedValue: parseFloat(estimatedValue) || 25000,
      productInterests: productInterests.split(',').map(s => s.trim()).filter(Boolean),
      architectName: architectName.trim() || undefined,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    nexaStore.saveLead(newLead);
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setNeighborhood('Condomínio Quinta do Golfe');
    setEstimatedValue('45000');
    setProductInterests('Sofá Modular Vesper');
    setArchitectName('');
    setNotes('');
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white flex items-center gap-2">
            <span>CRM de Clienteling de Luxo</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 font-sans">
              Kanban de Vendas
            </span>
          </h1>
          <p className="text-xs text-stone-400 mt-1">
            Gestão consultiva do ciclo de vida dos clientes, condomínios de alto padrão e especificadores.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black font-semibold text-xs sm:text-sm hover:brightness-110 shadow-lg shadow-[#D4AF37]/20 transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Novo Lead de Luxo</span>
        </button>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 items-start overflow-x-auto pb-4">
        {STAGES.map((stage) => {
          const stageLeads = leads.filter(l => l.stage === stage.key);
          const stageTotal = stageLeads.reduce((acc, l) => acc + l.estimatedValue, 0);

          return (
            <div
              key={stage.key}
              className="rounded-2xl bg-[#090F0C] border border-stone-800/80 p-3.5 flex flex-col min-h-[500px]"
            >
              {/* Column Header */}
              <div className="pb-3 mb-3 border-b border-stone-800/60">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${stage.color}`}>
                    {stage.title}
                  </span>
                  <span className="text-xs font-semibold text-stone-400">
                    {stageLeads.length}
                  </span>
                </div>
                <p className="text-xs font-bold text-white mt-2 font-display">
                  {formatBRL(stageTotal)}
                </p>
              </div>

              {/* Cards Stream */}
              <div className="flex-1 space-y-3">
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-3.5 rounded-xl bg-stone-900/60 hover:bg-stone-900 border border-stone-800 hover:border-[#D4AF37]/40 transition-all text-xs space-y-2 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-white leading-tight">{lead.name}</p>
                      <span className="text-[11px] font-bold text-[#F9E498] shrink-0">
                        {formatBRL(lead.estimatedValue)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-stone-400">
                      <MapPin size={12} className="text-[#D4AF37] shrink-0" />
                      <span className="truncate">{lead.neighborhood || lead.city}</span>
                    </div>

                    <div className="p-2 rounded bg-black/40 border border-stone-800 text-[11px] text-stone-300">
                      <span className="text-stone-500 block text-[9px] uppercase font-bold">Interesse:</span>
                      {lead.productInterests.join(', ')}
                    </div>

                    {lead.architectName && (
                      <div className="flex items-center gap-1 text-[10px] text-purple-400">
                        <Building2 size={11} />
                        <span className="truncate">Arq: {lead.architectName}</span>
                      </div>
                    )}

                    {/* Stage Switcher Controls */}
                    <div className="pt-2 border-t border-stone-800/60 flex items-center justify-between">
                      <button
                        onClick={() => moveStage(lead.id, lead.stage, 'prev')}
                        disabled={stage.key === 'new'}
                        className="p-1 rounded hover:bg-stone-800 text-stone-400 disabled:opacity-20"
                        title="Fase anterior"
                      >
                        <ChevronLeft size={14} />
                      </button>

                      <span className="text-[10px] text-stone-500">{lead.phone}</span>

                      <button
                        onClick={() => moveStage(lead.id, lead.stage, 'next')}
                        disabled={stage.key === 'closed'}
                        className="p-1 rounded hover:bg-stone-800 text-[#D4AF37] disabled:opacity-20"
                        title="Avançar fase"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}

                {stageLeads.length === 0 && (
                  <div className="h-32 flex items-center justify-center text-[11px] text-stone-600 border border-dashed border-stone-800/50 rounded-xl">
                    Sem leads nesta fase
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* New Lead Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0C1210] border border-stone-800 rounded-3xl p-6 shadow-2xl relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-5 top-5 text-stone-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <h2 className="text-lg font-display font-bold text-white mb-1">
              Cadastrar Oportunidade VIP
            </h2>
            <p className="text-xs text-stone-400 mb-6">
              Registre novos clientes e residências em Ribeirão Preto.
            </p>

            <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-300 font-medium mb-1">Nome do Cliente *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dra. Mariana Vasconcellos"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Telefone / WhatsApp *</label>
                  <input
                    type="text"
                    required
                    placeholder="+55 (16) 99..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Valor Estimado (R$)</label>
                  <input
                    type="number"
                    placeholder="45000"
                    value={estimatedValue}
                    onChange={(e) => setEstimatedValue(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Condomínio / Bairro (Ribeirão Preto)</label>
                <select
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Condomínio Quinta do Golfe">Condomínio Quinta do Golfe</option>
                  <option value="Residencial Alphaville 1">Residencial Alphaville 1</option>
                  <option value="Condomínio San Marco (Ilha Roma)">Condomínio San Marco (Ilha Roma)</option>
                  <option value="Jardim Botânico">Jardim Botânico</option>
                  <option value="Condomínio Quinta da Alvorada">Condomínio Quinta da Alvorada</option>
                  <option value="Residencial Guaporé">Residencial Guaporé</option>
                  <option value="Outro Bairro">Outro Bairro / Região</option>
                </select>
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Peças de Interesse</label>
                <input
                  type="text"
                  placeholder="Ex: Sofá Modular Vesper, Poltrona Belga"
                  value={productInterests}
                  onChange={(e) => setProductInterests(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Escritório de Arquitetura Parceiro (opcional)</label>
                <input
                  type="text"
                  placeholder="Ex: Studio Rossi Arquitetura"
                  value={architectName}
                  onChange={(e) => setArchitectName(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Observações do Projeto</label>
                <textarea
                  rows={2}
                  placeholder="Detalhes sobre a planta, tecidos preferidos, prazo de mudança..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black font-semibold hover:brightness-110"
                >
                  Salvar Oportunidade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
