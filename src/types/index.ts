export type ProductCategory = 
  | 'sofas' 
  | 'poltronas' 
  | 'salas-de-jantar' 
  | 'mesas' 
  | 'cadeiras' 
  | 'decoracao';

export interface ProductVariation {
  id: string;
  name: string;
  type: 'fabric' | 'finish' | 'size';
  previewColor?: string; // hex color for preview
  extraPrice?: number;
}

export interface ProductDimensions {
  width?: number; // cm
  depth?: number;
  height?: number;
  text?: string; // ex: "280 x 115 x 82 cm"
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  price: number;
  consultPriceOnly?: boolean;
  images: string[];
  dimensions: ProductDimensions;
  isReadyDelivery: boolean; // Pronta-entrega no showroom
  deliveryTimeDays: number; // Prazo sob encomenda
  featured: boolean;
  fabrics: ProductVariation[];
  finishes: ProductVariation[];
  sizes: string[];
  designer?: string;
  stockCount: number;
  specs: { label: string; value: string }[];
}

export type LeadStage = 
  | 'new'            // Novo Contato (Instagram/Site)
  | 'curation'       // Curadoria & Seleção de Peças
  | 'showroom_visit' // Visita Agendada ao Showroom
  | 'proposal'       // Proposta / Orçamento Enviado
  | 'negotiation'    // Em Negociação / Análise com Arquiteto
  | 'closed'         // Fechado
  | 'delivered';     // Entregue & Pós-Venda

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  neighborhood?: string; // Bairro/Condomínio em Ribeirão Preto
  city: string;
  stage: LeadStage;
  estimatedValue: number;
  productInterests: string[];
  architectName?: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface MetaMessage {
  id: string;
  sender: 'customer' | 'agent' | 'system';
  text: string;
  timestamp: string;
  status?: 'sent' | 'delivered' | 'read';
  isStoryMention?: boolean;
  storyReplyTo?: string;
  reaction?: string;
  adId?: string;
}

export interface MetaConversation {
  id: string;
  channel: 'whatsapp' | 'instagram' | 'messenger';
  customerName: string;
  customerHandle: string;
  customerAvatar?: string;
  unreadCount: number;
  lastMessageText: string;
  lastMessageTimestamp: string;
  assignedAgent?: string;
  isPriority?: boolean;
  labels?: string[];
  bio?: string;
  adId?: string;
  leadStage?: string;
  orderStatus?: string;
  notes?: string[];
  contextProduct?: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
  messages: MetaMessage[];
  leadId?: string;
}

export interface ArchitectPartner {
  id: string;
  name: string;
  office: string;
  phone: string;
  email: string;
  activeProjects: number;
  totalVolume: number;
  rtEarned: number; // Reserva Técnica
}
