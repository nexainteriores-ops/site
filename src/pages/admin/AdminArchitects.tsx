import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Building2, 
  Phone, 
  Mail, 
  DollarSign, 
  Award, 
  ExternalLink,
  Plus,
  Sparkles
} from 'lucide-react';
import { nexaStore, formatBRL } from '../../lib/store';
import { ArchitectPartner } from '../../types';

export const AdminArchitects: React.FC = () => {
  const [architects, setArchitects] = useState<ArchitectPartner[]>([]);

  useEffect(() => {
    setArchitects(nexaStore.getArchitects());
  }, []);

  const totalVolume = architects.reduce((acc, a) => acc + a.totalVolume, 0);
  const totalRT = architects.reduce((acc, a) => acc + a.rtEarned, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white flex items-center gap-2">
            <span>Portal de Especificadores & RT</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-400 border border-purple-500/30 font-sans">
              Arquitetura & Design
            </span>
          </h1>
          <p className="text-xs text-stone-400 mt-1">
            Gestão de escritórios parceiros, Reserva Técnica (RT) e especificações para residências de luxo.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-2xl bg-[#090F0C] border border-stone-800">
          <span className="text-xs text-stone-400 uppercase font-semibold block mb-1">Escritórios Ativos</span>
          <p className="text-2xl font-bold font-display text-white">{architects.length}</p>
          <p className="text-xs text-purple-400 mt-1">Parceiros em Ribeirão Preto e região</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#090F0C] border border-stone-800">
          <span className="text-xs text-stone-400 uppercase font-semibold block mb-1">Volume Especificado</span>
          <p className="text-2xl font-bold font-display text-white">{formatBRL(totalVolume)}</p>
          <p className="text-xs text-stone-400 mt-1">Mobiliário de luxo nos projetos parceiros</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#090F0C] border border-stone-800">
          <span className="text-xs text-stone-400 uppercase font-semibold block mb-1">Total RT Acumulada (10%)</span>
          <p className="text-2xl font-bold font-display text-[#F9E498]">{formatBRL(totalRT)}</p>
          <p className="text-xs text-emerald-400 mt-1">Comissionamento de especificador</p>
        </div>
      </div>

      {/* Architects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {architects.map((arch) => (
          <div
            key={arch.id}
            className="p-6 rounded-2xl bg-[#090F0C] border border-stone-800/80 hover:border-purple-500/40 transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display font-semibold text-white text-base">{arch.name}</h3>
                  <p className="text-xs text-purple-400 flex items-center gap-1 mt-0.5">
                    <Building2 size={13} />
                    <span>{arch.office}</span>
                  </p>
                </div>
                <span className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                  <Award size={18} />
                </span>
              </div>

              <div className="mt-4 pt-4 border-t border-stone-800/80 space-y-2 text-xs text-stone-400">
                <div className="flex items-center gap-2">
                  <Phone size={13} className="text-[#D4AF37]" />
                  <span>{arch.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={13} className="text-[#D4AF37]" />
                  <span>{arch.email}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-800/80 grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-stone-900/60 border border-stone-800">
                <span className="text-[10px] text-stone-500 block">Projetos</span>
                <span className="font-bold text-white text-sm">{arch.activeProjects} ativos</span>
              </div>
              <div className="p-2.5 rounded-xl bg-stone-900/60 border border-stone-800">
                <span className="text-[10px] text-stone-500 block">RT Acumulada</span>
                <span className="font-bold text-[#F9E498] text-sm">{formatBRL(arch.rtEarned)}</span>
              </div>
            </div>

            <a
              href={`https://wa.me/${arch.phone.replace(/\D/g, '')}?text=Olá, ${arch.name}! Gostaria de compartilhar as novidades do showroom da Nexa Interiores.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 text-xs font-medium flex items-center justify-center gap-2 transition-all"
            >
              <Phone size={13} className="text-emerald-400" />
              <span>Contatar via WhatsApp</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
