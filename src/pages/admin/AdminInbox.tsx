import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Send, 
  Paperclip, 
  Smile, 
  Image as ImageIcon, 
  Mic, 
  Star, 
  Trash2, 
  Mail, 
  Check, 
  AlertOctagon, 
  CheckCheck, 
  SlidersHorizontal, 
  Plus, 
  ChevronDown, 
  ExternalLink, 
  Sparkles, 
  Tag, 
  FileText, 
  User, 
  Store, 
  CheckCircle2, 
  Flame, 
  Heart,
  Megaphone,
  CheckSquare,
  Settings
} from 'lucide-react';
import { nexaStore, formatBRL } from '../../lib/store';
import { MetaConversation, MetaMessage } from '../../types';

export const AdminInbox: React.FC = () => {
  const [conversations, setConversations] = useState<MetaConversation[]>([]);
  const [selectedId, setSelectedId] = useState<string>('conv-douglas');
  const [activeTab, setActiveTab] = useState<'all' | 'messenger' | 'instagram' | 'whatsapp' | 'comments'>('all');
  const [subFilter, setSubFilter] = useState<'all' | 'unread' | 'priority' | 'ad_replies'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [inputMessage, setInputMessage] = useState('');
  const [newNote, setNewNote] = useState('');
  const [showAddNote, setShowAddNote] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = nexaStore.getConversations();
    setConversations(list);
    if (list.length > 0 && !selectedId) {
      setSelectedId(list[0].id);
    }

    const handleUpdate = () => {
      const updated = nexaStore.getConversations();
      setConversations(updated);
    };

    window.addEventListener('nexa-store-update', handleUpdate);
    return () => window.removeEventListener('nexa-store-update', handleUpdate);
  }, [selectedId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedId, conversations]);

  const selectedConv = conversations.find(c => c.id === selectedId) || conversations[0];

  // Counts based on actual data
  const instagramCount = conversations.filter(c => c.channel === 'instagram').length;
  const whatsappCount = conversations.filter(c => c.channel === 'whatsapp').length;
  const unreadCount = conversations.filter(c => c.unreadCount > 0).length;

  const filteredConversations = conversations.filter(c => {
    const matchesTab = 
      activeTab === 'all' || 
      (activeTab === 'instagram' && c.channel === 'instagram') ||
      (activeTab === 'whatsapp' && c.channel === 'whatsapp');

    const matchesSub = 
      subFilter === 'all' ||
      (subFilter === 'unread' && c.unreadCount > 0) ||
      (subFilter === 'priority' && c.isPriority) ||
      (subFilter === 'ad_replies' && (c.adId || c.labels?.some(l => l.includes('ad_id'))));

    const matchesSearch = 
      c.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessageText.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSub && matchesSearch;
  });

  const handleSelect = (id: string) => {
    setSelectedId(id);
    nexaStore.markConversationRead(id);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || !selectedConv) return;

    nexaStore.sendMetaMessage(selectedConv.id, inputMessage.trim(), 'agent');
    setInputMessage('');
  };

  const handleExportToCRM = () => {
    if (!selectedConv) return;
    nexaStore.saveLead({
      id: `lead-export-${Date.now()}`,
      name: selectedConv.customerName,
      phone: selectedConv.customerHandle,
      city: 'Ribeirão Preto',
      neighborhood: 'Jardim Botânico / Quinta do Golfe',
      stage: 'curation',
      estimatedValue: selectedConv.contextProduct?.price || 45000,
      productInterests: selectedConv.contextProduct ? [selectedConv.contextProduct.name] : ['Mobiliário de Luxo'],
      architectName: selectedConv.channel === 'instagram' ? selectedConv.customerName : undefined,
      notes: `Lead importado diretamente da Meta Inbox. Canal: ${selectedConv.channel}.`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    alert(`Cliente "${selectedConv.customerName}" enviado com sucesso para o Kanban de Vendas do CRM!`);
  };

  return (
    <div className="max-w-[1700px] mx-auto h-[calc(100vh-6.5rem)] flex flex-col font-sans text-stone-900 bg-white dark:bg-[#0B0F0E] dark:text-stone-100 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden">
      
      {/* 1. Meta Business Suite Top Bar */}
      <header className="border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-[#0D1210] px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-stone-900 dark:text-white">Inbox</h1>
            <span className="text-xs text-stone-500 dark:text-stone-400 hidden sm:inline">• Respond to messages, set up automations and more</span>
          </div>

          {/* Channel Filter Pills (Exact Match to Meta Business Suite) */}
          <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto pb-1 scrollbar-none text-xs font-semibold">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <span>All messages</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeTab === 'all' ? 'bg-blue-800 text-white' : 'bg-red-500 text-white'}`}>
                9+
              </span>
            </button>

            <button
              onClick={() => setActiveTab('messenger')}
              className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all ${
                activeTab === 'messenger'
                  ? 'bg-blue-600 text-white'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <span>Messenger</span>
              <span className="text-[10px] opacity-70">0</span>
            </button>

            <button
              onClick={() => setActiveTab('instagram')}
              className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all ${
                activeTab === 'instagram'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <span>Instagram</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-red-500 text-white">
                9+
              </span>
            </button>

            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all ${
                activeTab === 'whatsapp'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <span>WhatsApp</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-700 text-white">
                {whatsappCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('comments')}
              className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all ${
                activeTab === 'comments'
                  ? 'bg-blue-600 text-white'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <span>Facebook comments</span>
              <span className="text-[10px] opacity-70">0</span>
            </button>

            <button
              onClick={() => setActiveTab('comments')}
              className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all ${
                activeTab === 'comments'
                  ? 'bg-purple-600 text-white'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <span>Instagram comments</span>
              <span className="text-[10px] opacity-70">0</span>
            </button>
          </div>
        </div>

        {/* Right Tools & Availability Indicator */}
        <div className="flex items-center gap-3">
          <a
            href="https://business.facebook.com/latest/inbox/all/?business_id=788282273895541&asset_id=1025121707355026"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline"
          >
            <span>Abrir no Meta Business Suite Real</span>
            <ExternalLink size={12} />
          </a>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available</span>
            <ChevronDown size={14} className="opacity-60" />
          </div>

          <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 dark:text-stone-400">
            <Settings size={16} />
          </button>
        </div>
      </header>

      {/* 2. Three-Column Main Workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
        
        {/* COLUMN 1: Conversation List (3.5 cols on desktop) */}
        <div className="md:col-span-4 lg:col-span-3 border-r border-stone-200 dark:border-stone-800/80 bg-stone-50 dark:bg-[#090E0C] flex flex-col">
          {/* Search Bar + Sub Filters */}
          <div className="p-3 border-b border-stone-200 dark:border-stone-800/80 space-y-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-[#121916] border border-stone-200 dark:border-stone-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Sub-Filters: Unread, Priority, Ad replies, Follow up */}
            <div className="flex items-center justify-between text-[11px] text-stone-600 dark:text-stone-400 pt-1">
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setSubFilter('all')}
                  className={`px-2 py-0.5 rounded font-medium ${subFilter === 'all' ? 'text-blue-600 dark:text-blue-400 font-bold' : 'hover:text-stone-900 dark:hover:text-white'}`}
                >
                  All
                </button>
                <button
                  onClick={() => setSubFilter('unread')}
                  className={`px-2 py-0.5 rounded font-medium ${subFilter === 'unread' ? 'text-blue-600 dark:text-blue-400 font-bold' : 'hover:text-stone-900 dark:hover:text-white'}`}
                >
                  Unread
                </button>
                <button
                  onClick={() => setSubFilter('priority')}
                  className={`px-2 py-0.5 rounded font-medium ${subFilter === 'priority' ? 'text-blue-600 dark:text-blue-400 font-bold' : 'hover:text-stone-900 dark:hover:text-white'}`}
                >
                  Priority
                </button>
                <button
                  onClick={() => setSubFilter('ad_replies')}
                  className={`px-2 py-0.5 rounded font-medium whitespace-nowrap ${subFilter === 'ad_replies' ? 'text-blue-600 dark:text-blue-400 font-bold' : 'hover:text-stone-900 dark:hover:text-white'}`}
                >
                  Ad replies
                </button>
              </div>

              <button className="flex items-center gap-1 text-[11px] font-semibold text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white shrink-0">
                <SlidersHorizontal size={12} />
                <span>Manage</span>
              </button>
            </div>
          </div>

          {/* Conversations Stream */}
          <div className="flex-1 overflow-y-auto divide-y divide-stone-100 dark:divide-stone-800/50">
            {filteredConversations.map((conv) => {
              const isSelected = conv.id === selectedConv?.id;
              const isWA = conv.channel === 'whatsapp';

              return (
                <button
                  key={conv.id}
                  onClick={() => handleSelect(conv.id)}
                  className={`w-full p-3.5 text-left transition-all flex items-start gap-3 relative ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-600 dark:border-blue-500'
                      : 'hover:bg-stone-100/70 dark:hover:bg-stone-900/40'
                  }`}
                >
                  {/* Avatar with Channel Badge */}
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 flex items-center justify-center font-bold text-xs text-stone-700 dark:text-stone-200 uppercase">
                      {conv.customerName.slice(0, 2)}
                    </div>
                    {/* Channel icon badge */}
                    <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold text-white shadow-sm ${
                      isWA ? 'bg-emerald-500' : 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600'
                    }`}>
                      {isWA ? 'W' : 'IG'}
                    </div>
                  </div>

                  {/* Middle Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className={`text-xs truncate ${conv.unreadCount > 0 ? 'font-bold text-stone-900 dark:text-white' : 'font-semibold text-stone-800 dark:text-stone-200'}`}>
                        {conv.customerName}
                      </p>
                      <span className="text-[10px] text-stone-400 shrink-0 ml-1">
                        {conv.lastMessageTimestamp}
                      </span>
                    </div>

                    <p className={`text-xs truncate mt-0.5 ${conv.unreadCount > 0 ? 'font-semibold text-stone-900 dark:text-white' : 'text-stone-500 dark:text-stone-400'}`}>
                      {conv.lastMessageText}
                    </p>

                    {/* Labels / Ad Pills */}
                    {conv.labels && conv.labels.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {conv.labels.slice(0, 2).map((lbl, idx) => (
                          <span 
                            key={idx}
                            className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
                              lbl.toLowerCase().includes('priority')
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                : 'bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                            }`}
                          >
                            {lbl.startsWith('ad_id') ? 'ad_id...' : lbl}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {conv.unreadCount > 0 && (
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-2" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* COLUMN 2: Chat Transcript & Actions (5.5 cols on desktop) */}
        <div className="md:col-span-8 lg:col-span-6 flex flex-col bg-white dark:bg-[#070B09]">
          {selectedConv ? (
            <>
              {/* Chat Header */}
              <div className="p-3.5 px-5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between bg-white dark:bg-[#0A0F0D]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-stone-200 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 flex items-center justify-center font-bold text-xs text-stone-700 dark:text-stone-200">
                    {selectedConv.customerName.slice(0, 2)}
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-stone-900 dark:text-white leading-tight">
                      {selectedConv.customerName}
                    </h2>
                    <button className="text-[11px] text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 flex items-center gap-1">
                      <span>Assign this conversation</span>
                      <ChevronDown size={12} />
                    </button>
                  </div>
                </div>

                {/* Top Actions: Spam, Trash, Unread, Star, Done */}
                <div className="flex items-center gap-1 text-stone-500 dark:text-stone-400">
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800" title="Report / Spam">
                    <AlertOctagon size={16} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800" title="Delete">
                    <Trash2 size={16} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800" title="Mark as unread">
                    <Mail size={16} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800" title="Star conversation">
                    <Star size={16} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-blue-600 dark:text-blue-400" title="Move to Done">
                    <CheckCheck size={18} />
                  </button>
                </div>
              </div>

              {/* Chat Body */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-stone-50/50 dark:bg-[#070B09]">
                {/* Notice message */}
                <div className="text-center">
                  <span className="text-[11px] text-stone-400 dark:text-stone-500 bg-stone-100 dark:bg-stone-900 px-3 py-1 rounded-full">
                    Use the latest version of the Instagram / WhatsApp app to see rich story media.
                  </span>
                </div>

                {/* Messages stream */}
                {selectedConv.messages.map((msg) => {
                  const isAgent = msg.sender === 'agent';

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isAgent ? 'items-end' : 'items-start'} space-y-1`}
                    >
                      {/* Timestamp header on some messages */}
                      <span className="text-[10px] text-stone-400 dark:text-stone-500 mb-0.5">
                        {msg.timestamp}
                      </span>

                      {/* Story Mention Card (Exact Replica of Meta's Purple Story Pill) */}
                      {msg.isStoryMention ? (
                        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-semibold shadow-md flex items-center gap-2">
                          <Sparkles size={14} className="text-pink-200" />
                          <span>Mentioned you in their story</span>
                          <span className="flex items-center gap-0.5 text-pink-200 ml-2">
                            <Heart size={12} className="fill-pink-200" />
                            <span>1</span>
                          </span>
                        </div>
                      ) : msg.storyReplyTo ? (
                        /* Story Reply Bubble */
                        <div className="max-w-[85%] sm:max-w-[70%] space-y-1">
                          <div className="text-[10px] bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 p-2 rounded-xl border border-blue-200 dark:border-blue-900">
                            Replied to {msg.storyReplyTo} story:
                          </div>
                          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs sm:text-sm font-medium shadow-md">
                            {msg.text}
                          </div>
                        </div>
                      ) : (
                        /* Standard Message Bubble */
                        <div
                          className={`max-w-[85%] sm:max-w-[75%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                            isAgent
                              ? 'bg-blue-600 text-white rounded-tr-none shadow-sm'
                              : 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 border border-stone-200 dark:border-stone-800 rounded-tl-none shadow-sm'
                          }`}
                        >
                          {msg.text}
                        </div>
                      )}

                      {/* Story Reaction Badge */}
                      {msg.reaction && (
                        <div className="flex items-center gap-1 text-xs bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded-full border border-stone-200 dark:border-stone-700 mt-1">
                          <span>{msg.reaction}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Bottom Input Area */}
              <form onSubmit={handleSendMessage} className="p-3 px-4 bg-white dark:bg-[#0A0F0D] border-t border-stone-200 dark:border-stone-800 flex items-center gap-2">
                <div className="flex items-center gap-1 text-stone-500 dark:text-stone-400">
                  <button type="button" className="p-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg">
                    <ImageIcon size={18} />
                  </button>
                  <button type="button" className="p-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg">
                    <Smile size={18} />
                  </button>
                  <button type="button" className="p-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg">
                    <Paperclip size={18} />
                  </button>
                </div>

                <input
                  type="text"
                  placeholder={selectedConv.channel === 'whatsapp' ? 'Reply on WhatsApp...' : 'Reply on Instagram...'}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  className="flex-1 bg-stone-100 dark:bg-[#121916] border border-stone-200 dark:border-stone-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-blue-500"
                />

                <button
                  type="submit"
                  disabled={!inputMessage.trim()}
                  className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white transition-all shrink-0"
                >
                  <Send size={15} />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-stone-400 text-sm">
              Select a conversation to start messaging.
            </div>
          )}
        </div>

        {/* COLUMN 3: Meta CRM Profile Drawer (3 cols on desktop) */}
        <div className="hidden lg:flex lg:col-span-3 flex-col bg-white dark:bg-[#080D0B] border-l border-stone-200 dark:border-stone-800/80 p-5 overflow-y-auto space-y-6 text-xs">
          {selectedConv && (
            <>
              {/* Profile Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-stone-200 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 flex items-center justify-center font-bold text-sm text-stone-800 dark:text-stone-200">
                    {selectedConv.customerName.slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900 dark:text-white text-sm leading-snug">
                      {selectedConv.customerName}
                    </h3>
                    <a href={`https://instagram.com/${selectedConv.customerHandle.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-semibold text-[11px] hover:underline flex items-center gap-1 mt-0.5">
                      <span>View profile</span>
                      <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
              </div>

              {/* About: Manage lead capture */}
              <div className="space-y-1.5 pb-4 border-b border-stone-200 dark:border-stone-800">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-800 dark:text-stone-200">About</span>
                  <button className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">Edit</button>
                </div>
                <p className="text-stone-500 dark:text-stone-400 text-[11px]">Manage lead capture</p>
              </div>

              {/* Instagram / WhatsApp Profile Bio */}
              <div className="space-y-2 pb-4 border-b border-stone-200 dark:border-stone-800">
                <span className="font-bold text-stone-800 dark:text-stone-200 block">
                  {selectedConv.channel === 'whatsapp' ? 'WhatsApp profile' : 'Instagram profile'}
                </span>
                <p className="font-semibold text-stone-900 dark:text-white text-[11px]">
                  {selectedConv.customerHandle}
                </p>
                {selectedConv.bio && (
                  <p className="text-stone-500 dark:text-stone-400 text-[11px] leading-relaxed whitespace-pre-wrap">
                    {selectedConv.bio}
                  </p>
                )}
              </div>

              {/* Activity (Lead Stage / Order Status) */}
              <div className="space-y-3 pb-4 border-b border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-stone-800 dark:text-stone-200">Activity</span>
                  <span className="text-[9px] bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 px-1.5 py-0.5 rounded font-semibold">
                    Recommended
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-stone-600 dark:text-stone-400">Lead stage</span>
                  <button 
                    onClick={handleExportToCRM}
                    className="px-2.5 py-1 rounded bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-semibold border border-stone-200 dark:border-stone-700 transition-all"
                  >
                    Mark as lead
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-stone-600 dark:text-stone-400">Order status</span>
                  <button className="text-stone-400 dark:text-stone-500 hover:text-stone-200 flex items-center gap-1">
                    <span>Select option</span>
                    <ChevronDown size={12} />
                  </button>
                </div>
              </div>

              {/* Labels (Exact Match to Meta Business Suite) */}
              <div className="space-y-3 pb-4 border-b border-stone-200 dark:border-stone-800">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-800 dark:text-stone-200">Labels</span>
                  <button className="text-blue-600 dark:text-blue-400 font-semibold text-[11px] hover:underline">
                    Manage labels
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedConv.labels?.map((label, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 flex items-center gap-1"
                    >
                      <Tag size={10} />
                      <span>{label}</span>
                    </span>
                  ))}
                  <button className="px-2 py-1 rounded-full text-[10px] font-semibold border border-dashed border-stone-300 dark:border-stone-700 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200">
                    + Add label
                  </button>
                </div>

                {/* Suggested Labels */}
                <div className="pt-1 space-y-1">
                  <span className="text-[10px] text-stone-400 block font-medium">Suggested labels:</span>
                  <div className="flex flex-wrap gap-1">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 cursor-pointer">
                      New customer
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 border border-stone-200 dark:border-stone-700 cursor-pointer">
                      Today's date (10/09)
                    </span>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2 pb-4 border-b border-stone-200 dark:border-stone-800">
                <span className="font-bold text-stone-800 dark:text-stone-200 block">Notes</span>
                <p className="text-[10px] text-stone-400">Keep track of important customer interactions</p>

                {selectedConv.notes && selectedConv.notes.map((note, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-[11px] text-stone-700 dark:text-stone-300">
                    {note}
                  </div>
                ))}

                {showAddNote ? (
                  <div className="space-y-2 pt-1">
                    <textarea
                      rows={2}
                      placeholder="Write a note..."
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      className="w-full bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg p-2 text-xs"
                    />
                    <div className="flex justify-end gap-1">
                      <button onClick={() => setShowAddNote(false)} className="px-2 py-1 text-stone-400 text-[10px]">Cancel</button>
                      <button onClick={() => {
                        if (newNote.trim()) {
                          selectedConv.notes = [...(selectedConv.notes || []), newNote.trim()];
                          setNewNote('');
                          setShowAddNote(false);
                        }
                      }} className="px-2 py-1 bg-blue-600 text-white rounded text-[10px] font-semibold">Save</button>
                    </div>
                  </div>
                ) : (
                  <button 
                    onClick={() => setShowAddNote(true)}
                    className="text-blue-600 dark:text-blue-400 font-semibold text-[11px] hover:underline flex items-center gap-1 pt-1"
                  >
                    <span>+ Add note</span>
                  </button>
                )}
              </div>

              {/* NEXA SUITE EXCLUSIVE: One-Click CRM Action */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#D4AF37]/15 to-transparent border border-[#D4AF37]/30 space-y-2">
                <div className="flex items-center gap-1.5 text-[#D4AF37] font-bold text-xs uppercase tracking-wide">
                  <Sparkles size={14} />
                  <span>Acelerar Fechamento (Nexa)</span>
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Envie este contato do Meta diretamente para o funil consultivo de vendas de alto padrão.
                </p>
                <button
                  onClick={handleExportToCRM}
                  className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black font-bold text-xs hover:brightness-110 transition-all shadow-md"
                >
                  Exportar para Kanban de Vendas
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
