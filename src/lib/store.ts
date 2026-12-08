import { Product, Lead, LeadStage, MetaConversation, ArchitectPartner } from '../types';
import { INITIAL_PRODUCTS, INITIAL_LEADS, INITIAL_CONVERSATIONS, INITIAL_ARCHITECTS } from '../data/initialData';

const STORAGE_KEYS = {
  PRODUCTS: 'nexa_suite_products_v2',
  LEADS: 'nexa_suite_leads_v2',
  CONVERSATIONS: 'nexa_suite_conversations_v2',
  ARCHITECTS: 'nexa_suite_architects_v2'
};

function getStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('nexa-store-update', { detail: { key } }));
  } catch (e) {
    console.error('Erro ao salvar no storage:', e);
  }
}

export const nexaStore = {
  // --- PRODUTOS & INVENTÁRIO ---
  getProducts(): Product[] {
    return getStorage<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  },

  getProductById(id: string): Product | undefined {
    return this.getProducts().find(p => p.id === id);
  },

  saveProduct(product: Product): Product {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    let updated: Product[];
    if (index >= 0) {
      updated = [...products];
      updated[index] = product;
    } else {
      updated = [product, ...products];
    }
    setStorage(STORAGE_KEYS.PRODUCTS, updated);
    return product;
  },

  deleteProduct(id: string): void {
    const products = this.getProducts().filter(p => p.id !== id);
    setStorage(STORAGE_KEYS.PRODUCTS, products);
  },

  // --- CRM & LEADS ---
  getLeads(): Lead[] {
    return getStorage<Lead[]>(STORAGE_KEYS.LEADS, INITIAL_LEADS);
  },

  saveLead(lead: Lead): Lead {
    const leads = this.getLeads();
    const index = leads.findIndex(l => l.id === lead.id);
    let updated: Lead[];
    if (index >= 0) {
      updated = [...leads];
      updated[index] = { ...lead, updatedAt: new Date().toISOString() };
    } else {
      updated = [{ ...lead, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, ...leads];
    }
    setStorage(STORAGE_KEYS.LEADS, updated);
    return lead;
  },

  updateLeadStage(id: string, stage: LeadStage): void {
    const leads = this.getLeads();
    const updated = leads.map(l => l.id === id ? { ...l, stage, updatedAt: new Date().toISOString() } : l);
    setStorage(STORAGE_KEYS.LEADS, updated);
  },

  // --- META INBOX ---
  getConversations(): MetaConversation[] {
    return getStorage<MetaConversation[]>(STORAGE_KEYS.CONVERSATIONS, INITIAL_CONVERSATIONS);
  },

  sendMetaMessage(conversationId: string, text: string, sender: 'agent' | 'customer' = 'agent'): MetaConversation | null {
    const conversations = this.getConversations();
    const index = conversations.findIndex(c => c.id === conversationId);
    if (index < 0) return null;

    const conv = conversations[index];
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const newMessage = {
      id: `msg-${Date.now()}`,
      sender,
      text,
      timestamp: timeStr,
      status: 'sent' as const
    };

    const updatedConv: MetaConversation = {
      ...conv,
      lastMessageText: text,
      lastMessageTimestamp: timeStr,
      unreadCount: sender === 'customer' ? conv.unreadCount + 1 : 0,
      messages: [...conv.messages, newMessage]
    };

    const updatedList = [...conversations];
    updatedList[index] = updatedConv;
    setStorage(STORAGE_KEYS.CONVERSATIONS, updatedList);
    return updatedConv;
  },

  markConversationRead(conversationId: string): void {
    const conversations = this.getConversations();
    const updated = conversations.map(c => c.id === conversationId ? { ...c, unreadCount: 0 } : c);
    setStorage(STORAGE_KEYS.CONVERSATIONS, updated);
  },

  // Iniciar conversa vinda do botão de concierge do site
  startConciergeChat(product: Product, selectedFabric?: string, selectedFinish?: string): string {
    const conversations = this.getConversations();
    const convId = `chat-web-${Date.now()}`;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newConv: MetaConversation = {
      id: convId,
      channel: 'whatsapp',
      customerName: 'Cliente do Site (Ribeirão Preto)',
      customerHandle: '+55 (16) Online',
      unreadCount: 1,
      lastMessageText: `Interesse no ${product.name}`,
      lastMessageTimestamp: timeStr,
      assignedAgent: 'Raul (Nexa Concierge)',
      contextProduct: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0]
      },
      messages: [
        {
          id: `m-init-${Date.now()}`,
          sender: 'customer',
          text: `Olá! Estou explorando o site da Nexa e tenho interesse no móvel: *${product.name}* (${product.categoryLabel}). ${
            selectedFabric ? `\nTecido preferido: ${selectedFabric}` : ''
          }${selectedFinish ? `\nAcabamento: ${selectedFinish}` : ''}\nGostaria de consultar prazos de entrega e agendar uma visita ao showroom.`,
          timestamp: timeStr,
          status: 'delivered'
        }
      ]
    };

    setStorage(STORAGE_KEYS.CONVERSATIONS, [newConv, ...conversations]);
    return convId;
  },

  // --- ARQUITETOS ---
  getArchitects(): ArchitectPartner[] {
    return getStorage<ArchitectPartner[]>(STORAGE_KEYS.ARCHITECTS, INITIAL_ARCHITECTS);
  },

  // --- RESET TO FACTORY SEED ---
  resetToInitial(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.LEADS);
    localStorage.removeItem(STORAGE_KEYS.CONVERSATIONS);
    localStorage.removeItem(STORAGE_KEYS.ARCHITECTS);
    window.dispatchEvent(new CustomEvent('nexa-store-update', { detail: { reset: true } }));
  }
};

export function formatBRL(amount: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  }).format(amount);
}
