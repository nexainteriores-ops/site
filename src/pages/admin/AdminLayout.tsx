import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Kanban, 
  Package, 
  Users, 
  ExternalLink, 
  CheckCircle2, 
  ShieldCheck,
  Menu,
  X,
  Bell
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { nexaStore } from '../../lib/store';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const conversations = nexaStore.getConversations();
  const totalUnread = conversations.reduce((acc, c) => acc + c.unreadCount, 0);

  React.useEffect(() => {
    const loader = document.getElementById('app-loader');
    if (loader) {
      loader.style.opacity = '0';
      loader.style.pointerEvents = 'none';
      setTimeout(() => loader.remove(), 200);
    }
  }, []);

  const navItems = [
    { label: 'Visão Geral', path: '/admin', icon: LayoutDashboard },
    { 
      label: 'Meta Inbox', 
      path: '/admin/inbox', 
      icon: MessageSquare, 
      badge: totalUnread > 0 ? totalUnread : undefined 
    },
    { label: 'CRM de Vendas', path: '/admin/crm', icon: Kanban },
    { label: 'Inventário & Catálogo', path: '/admin/inventory', icon: Package },
    { label: 'Arquitetos & RT', path: '/admin/architects', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#070B0A] text-stone-100 flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#0A100E]/90 backdrop-blur-md border-b border-stone-800/80 px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 text-stone-400 hover:text-white"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link to="/admin" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8B6D1B] flex items-center justify-center font-serif font-bold text-black text-sm">
              N
            </div>
            <div>
              <span className="font-display font-bold text-sm tracking-wide text-white">NEXA SUITE</span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/20">
                Operating System
              </span>
            </div>
          </Link>
        </div>

        {/* Status Indicators & External Link */}
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="hidden lg:flex items-center gap-4 text-xs text-stone-400 border-r border-stone-800 pr-6">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>WhatsApp Cloud API Conectada</span>
            </div>
            <div className="flex items-center gap-1.5 text-stone-300">
              <CheckCircle2 size={13} className="text-[#D4AF37]" />
              <span>Instagram Direct Sincronizado</span>
            </div>
          </div>

          <Link 
            to="/" 
            target="_blank"
            className="flex items-center gap-1.5 text-xs text-stone-300 hover:text-[#D4AF37] bg-stone-900/80 hover:bg-stone-800 border border-stone-700/60 px-3 py-1.5 rounded-full transition-all"
          >
            <span>Ver Vitrine do Site</span>
            <ExternalLink size={13} />
          </Link>

          <div className="flex items-center gap-2 pl-2 border-l border-stone-800">
            <div className="w-8 h-8 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-xs font-semibold text-[#D4AF37]">
              RC
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-medium text-white leading-tight">Raul (Admin)</p>
              <p className="text-[10px] text-stone-400 leading-tight">Showroom RP</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-1 flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 bg-[#080D0B] border-r border-stone-800/80 p-4 shrink-0">
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group",
                    isActive 
                      ? "bg-[#D4AF37]/15 text-[#F9E498] border border-[#D4AF37]/30 shadow-[0_0_15px_rgba(212,175,55,0.08)]" 
                      : "text-stone-400 hover:text-stone-100 hover:bg-stone-900/60"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={cn(isActive ? "text-[#D4AF37]" : "text-stone-400 group-hover:text-stone-200")} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-[#D4AF37] text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 border-t border-stone-800/80">
            <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-800/60 text-xs">
              <div className="flex items-center gap-2 text-[#D4AF37] font-semibold mb-1">
                <ShieldCheck size={14} />
                <span>Nexa Ribeirão Preto</span>
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Av. Norma Valério Corrêa, 316
                <br />
                Jardim Botânico
              </p>
            </div>
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col p-6">
            <div className="flex items-center justify-between pb-4 border-b border-stone-800">
              <span className="font-display font-bold text-white">Menu NEXA SUITE</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-stone-400">
                <X size={24} />
              </button>
            </div>
            <nav className="mt-6 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl text-base font-medium",
                      isActive ? "bg-[#D4AF37]/20 text-[#F9E498]" : "text-stone-300 hover:bg-stone-900"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={20} className={isActive ? "text-[#D4AF37]" : "text-stone-400"} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="bg-[#D4AF37] text-black text-xs font-bold px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#060A08]">
          {children}
        </main>
      </div>
    </div>
  );
};
