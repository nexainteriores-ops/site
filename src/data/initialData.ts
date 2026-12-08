import { Product, Lead, MetaConversation, ArchitectPartner } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // --- SOFÁS ---
  {
    id: 'sofa-vesper-01',
    name: 'Sofá Modular Vesper',
    category: 'sofas',
    categoryLabel: 'Sofás de Alto Padrão',
    tagline: 'Linhas orgânicas fluidas e conforto escultural',
    description: 'Com design inspirado nas formas naturais da arquitetura contemporânea, o Sofá Vesper combina módulos versáteis revestidos em linho cru europeu com estrutura interna em madeira maciça certificada e espuma viscoelástica de alta resiliência.',
    price: 34800,
    images: ['/images/sofas/s1.webp', '/images/sofas/s4.webp'],
    dimensions: { width: 320, depth: 120, height: 82, text: '320 x 120 x 82 cm (Modular)' },
    isReadyDelivery: true,
    deliveryTimeDays: 0,
    featured: true,
    stockCount: 1,
    designer: 'Studio Nexa Autoral',
    fabrics: [
      { id: 'f-linho-cru', name: 'Linho Belga Cru', type: 'fabric', previewColor: '#E6E2D8' },
      { id: 'f-boucle-off', name: 'Bouclé Off-White', type: 'fabric', previewColor: '#F5F5F0', extraPrice: 2200 },
      { id: 'f-couro-camel', name: 'Couro Conhaque Legítimo', type: 'fabric', previewColor: '#9E5B32', extraPrice: 6500 },
      { id: 'f-veludo-fendi', name: 'Veludo Fendi Soft', type: 'fabric', previewColor: '#8E857B' }
    ],
    finishes: [
      { id: 'fn-carvalho', name: 'Pés em Carvalho Natural', type: 'finish', previewColor: '#BCA47B' },
      { id: 'fn-champagne', name: 'Pés Aço Carbono Champagne', type: 'finish', previewColor: '#D4AF37' },
      { id: 'fn-ebano', name: 'Pés Madeira Ébano Carbonizado', type: 'finish', previewColor: '#1A1A1A' }
    ],
    sizes: ['2.80m', '3.20m', '3.80m com chaise'],
    specs: [
      { label: 'Estrutura', value: 'Eucalipto tratado de reflorestamento com molas ensacadas' },
      { label: 'Assento', value: 'Espuma D33 Soft + manta de fibra siliconada' },
      { label: 'Almofadas', value: '100% fibra virgem com toque de plumas' },
      { label: 'Origem', value: 'Fabricação artesanal sob encomenda' }
    ]
  },
  {
    id: 'sofa-milano-02',
    name: 'Sofá Living Grand Milano',
    category: 'sofas',
    categoryLabel: 'Sofás de Alto Padrão',
    tagline: 'Presença imponente com costura artesanal de alfaiataria',
    description: 'Inspirado nos palacetes modernistas de Milão, este sofá possui proporções generosas com braços largos e detalhes de pesponto duplo feitos à mão. Uma peça que ancora o living com elegância atemporal.',
    price: 42500,
    images: ['/images/sofas/s2.webp', '/images/sofas/s5.webp'],
    dimensions: { width: 360, depth: 115, height: 85, text: '360 x 115 x 85 cm' },
    isReadyDelivery: false,
    deliveryTimeDays: 35,
    featured: true,
    stockCount: 0,
    designer: 'Studio Nexa',
    fabrics: [
      { id: 'f-couro-tobacco', name: 'Couro Bovino Tobacco', type: 'fabric', previewColor: '#5C3826' },
      { id: 'f-linho-stone', name: 'Linho Rústico Stone', type: 'fabric', previewColor: '#D1CCC0' },
      { id: 'f-boucle-warm', name: 'Bouclé Warm Sand', type: 'fabric', previewColor: '#EDE6DB' }
    ],
    finishes: [
      { id: 'fn-nogueira', name: 'Nogueira Natural', type: 'finish', previewColor: '#6B4226' },
      { id: 'fn-champagne', name: 'Aço Champagne Fosco', type: 'finish', previewColor: '#CBB484' }
    ],
    sizes: ['3.00m', '3.60m', '4.20m'],
    specs: [
      { label: 'Acabamento', value: 'Costura artesanal ponto celeiro' },
      { label: 'Conforto', value: 'HyperSoft com memória de retorno' }
    ]
  },
  {
    id: 'sofa-botanique-03',
    name: 'Sofá Curvo Botanique',
    category: 'sofas',
    categoryLabel: 'Sofás de Alto Padrão',
    tagline: 'Geometria escultural em meia-lua para livings integrados',
    description: 'A peça perfeita para espaços que demandam circulação fluida e pontos focais marcantes. O desenho em arco suave envolve o espaço com sofisticação.',
    price: 38900,
    images: ['/images/sofas/s3.webp'],
    dimensions: { width: 290, depth: 130, height: 78, text: '290 x 130 x 78 cm (Curvo)' },
    isReadyDelivery: true,
    deliveryTimeDays: 0,
    featured: false,
    stockCount: 1,
    fabrics: [
      { id: 'f-boucle-off', name: 'Bouclé Texturizado', type: 'fabric', previewColor: '#F5F5F0' },
      { id: 'f-linho-cru', name: 'Linho Cru', type: 'fabric', previewColor: '#E6E2D8' }
    ],
    finishes: [{ id: 'fn-oculto', name: 'Base Oculta Recuada', type: 'finish', previewColor: '#333333' }],
    sizes: ['2.90m raio único'],
    specs: [{ label: 'Conceito', value: 'Peça central para livings 360°' }]
  },

  // --- POLTRONAS ---
  {
    id: 'poltrona-belga-01',
    name: 'Poltrona Belga Giratória',
    category: 'poltronas',
    categoryLabel: 'Poltronas de Design',
    tagline: 'Silhueta orgânica com base giratória silenciosa em latão',
    description: 'A Poltrona Belga foi desenhada para criar um ponto de contemplação e leitura com conforto ergonômico ímpar. O espaldar curvado abraça o corpo, e sua base possui rotação com retorno suave de alto padrão.',
    price: 14200,
    images: ['/images/poltronas/p1.webp', '/images/poltronas/p4.webp'],
    dimensions: { width: 92, depth: 95, height: 84, text: '92 x 95 x 84 cm' },
    isReadyDelivery: true,
    deliveryTimeDays: 0,
    featured: true,
    stockCount: 2,
    designer: 'Edição Especial Milão',
    fabrics: [
      { id: 'f-boucle', name: 'Bouclé Panna', type: 'fabric', previewColor: '#F4EFEB' },
      { id: 'f-couro-caramelo', name: 'Couro Italiano Caramelo', type: 'fabric', previewColor: '#AF6E4D', extraPrice: 2400 },
      { id: 'f-veludo-esmeralda', name: 'Veludo Silk Esmeralda', type: 'fabric', previewColor: '#1B4D3E', extraPrice: 1500 }
    ],
    finishes: [
      { id: 'fn-latao-dourado', name: 'Base Latão Dourado Escovado', type: 'finish', previewColor: '#D4AF37' },
      { id: 'fn-preto-fosco', name: 'Base Alumínio Preto Fosco', type: 'finish', previewColor: '#222222' }
    ],
    sizes: ['Padrão Ergonômico Lounge'],
    specs: [
      { label: 'Mecanismo', value: 'Rolamento blindado com retorno 360°' },
      { label: 'Estofamento', value: 'Espuma anatômica moldada a frio' }
    ]
  },

  // --- SALAS DE JANTAR ---
  {
    id: 'mesa-egyde-01',
    name: 'Mesa de Jantar Égyde',
    category: 'salas-de-jantar',
    categoryLabel: 'Salas de Jantar de Luxo',
    tagline: 'Tampo imponente em Mármore Paraná e base cônica escultural',
    description: 'A Mesa Égyde é uma declaração de nobreza. Seu tampo em corte orgânico com bordas polidas tipo bisotê descansa com precisão sobre cones revestidos artesanalmente em lâmina de nogueira ou laca acetinada.',
    price: 52000,
    images: ['/images/salas-de-jantar/m1.webp', '/images/salas-de-jantar/m2.webp'],
    dimensions: { width: 300, depth: 130, height: 76, text: '300 x 130 x 76 cm (10 a 12 Lugares)' },
    isReadyDelivery: true,
    deliveryTimeDays: 0,
    featured: true,
    stockCount: 1,
    designer: 'Ateliê Nexa Marcenaria',
    fabrics: [],
    finishes: [
      { id: 'fn-marmore-parana', name: 'Mármore Paraná Maciço', type: 'finish', previewColor: '#EBEAE5' },
      { id: 'fn-marmore-nero', name: 'Mármore Nero Marquina', type: 'finish', previewColor: '#2B2B2B', extraPrice: 6800 },
      { id: 'fn-nogueira-pura', name: 'Tampo Nogueira Natural Maciça', type: 'finish', previewColor: '#5C3826' }
    ],
    sizes: ['2.60m (8 lugares)', '3.00m (10 lugares)', '3.40m (12 lugares)'],
    specs: [
      { label: 'Tampo', value: 'Pedra natural impermeabilizada contra manchas' },
      { label: 'Capacidade', value: 'Acomoda até 12 convidados com máximo conforto' }
    ]
  },

  // --- MESAS DE CENTRO E APOIO ---
  {
    id: 'mesa-aghata-01',
    name: 'Trio de Mesas de Centro Orgânicas Ághata',
    category: 'mesas',
    categoryLabel: 'Mesas de Apoio e Centro',
    tagline: 'Composição dinâmica de três alturas em mármore e latão',
    description: 'Desenvolvido para criar sobreposições elegantes em frente ao sofá. As três peças podem ser usadas unidas em um único ponto focal ou distribuídas pelo living.',
    price: 19800,
    images: ['/images/mesas/m1.webp', '/images/mesas/m2.webp'],
    dimensions: { width: 160, depth: 110, height: 38, text: 'Composição Trio: 160 x 110 cm' },
    isReadyDelivery: true,
    deliveryTimeDays: 0,
    featured: true,
    stockCount: 2,
    fabrics: [],
    finishes: [
      { id: 'fn-combo-luxo', name: 'Mármore Branco + Madeira Nogueira + Latão', type: 'finish', previewColor: '#D4AF37' },
      { id: 'fn-combo-dark', name: 'Mármore Negro + Carvalho Carbonizado', type: 'finish', previewColor: '#222222' }
    ],
    sizes: ['Jogo com 3 mesas em alturas complementares'],
    specs: [{ label: 'Bordas', value: 'Facetadas e chanfradas à mão' }]
  },

  // --- CADEIRAS ---
  {
    id: 'cadeira-stella-01',
    name: 'Cadeira de Jantar Stella',
    category: 'cadeiras',
    categoryLabel: 'Cadeiras de Design',
    tagline: 'Leveza escultural, espaldar ergonômico e costura invisível',
    description: 'Projetada para harmonizar com mesas imponentes sem pesar visualmente no ambiente. Revestida em linho nobre com pés em madeira maciça usinada.',
    price: 3600,
    images: ['/images/cadeiras/c1.webp', '/images/cadeiras/c2.webp'],
    dimensions: { width: 56, depth: 58, height: 82, text: '56 x 58 x 82 cm' },
    isReadyDelivery: true,
    deliveryTimeDays: 0,
    featured: true,
    stockCount: 8,
    fabrics: [
      { id: 'f-linho-areia', name: 'Linho Areia', type: 'fabric', previewColor: '#E2DBD0' },
      { id: 'f-couro-champagne', name: 'Couro Soleta Natural', type: 'fabric', previewColor: '#C49B71', extraPrice: 650 }
    ],
    finishes: [
      { id: 'fn-carvalho', name: 'Madeira Maciça Carvalho', type: 'finish', previewColor: '#A8926D' },
      { id: 'fn-nogueira', name: 'Madeira Maciça Nogueira', type: 'finish', previewColor: '#5C3826' }
    ],
    sizes: ['Padrão Jantar'],
    specs: [{ label: 'Resistência', value: 'Certificada para até 160kg com estabilidade total' }]
  },

  // --- DECORAÇÃO ---
  {
    id: 'decor-thome-01',
    name: 'Abajur de Murano e Latão Forjado Thomé',
    category: 'decoracao',
    categoryLabel: 'Objetos de Decoração Exclusivos',
    tagline: 'Vidro soprado artesanalmente em Murano com haste em latão puro',
    description: 'Cada peça possui pequenas bolhas e variações térmicas que atestam sua autenticidade milenar. A luz difusa cria uma atmosfera acolhedora e intimista.',
    price: 8900,
    images: ['/images/decoracao/d1.webp', '/images/decoracao/d3.webp'],
    dimensions: { width: 38, depth: 38, height: 62, text: '38 x 38 x 62 cm' },
    isReadyDelivery: true,
    deliveryTimeDays: 0,
    featured: true,
    stockCount: 2,
    fabrics: [],
    finishes: [
      { id: 'fn-ouro-ambar', name: 'Vidro Murano Âmbar com Pó de Ouro 24k', type: 'finish', previewColor: '#D4AF37' },
      { id: 'fn-fume', name: 'Vidro Murano Fumê Escovado', type: 'finish', previewColor: '#555555' }
    ],
    sizes: ['Único'],
    specs: [
      { label: 'Autenticidade', value: 'Certificado de vidro artístico italiano acompanhado' },
      { label: 'Fiação', value: 'Cabo revestido em tecido dourado com dimerização suave' }
    ]
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-01',
    name: 'Douglas Oliveira Arquitetura | Ribeirão Preto',
    phone: '+55 (16) 99877-2233',
    email: 'contato@douglasoliveira.arq.br',
    neighborhood: 'Condomínio Quinta do Golfe',
    city: 'Ribeirão Preto',
    stage: 'curation',
    estimatedValue: 120000,
    productInterests: ['Mesa de Jantar Égyde', 'Cadeira Stella (x10)', 'Sofá Modular Vesper'],
    architectName: 'Douglas Oliveira',
    notes: 'Especificador parceiro chave. Indicando projeto completo no Quinta do Golfe com sala de jantar e living integrado.',
    createdAt: '2026-10-06T14:30:00Z',
    updatedAt: '2026-10-09T08:16:00Z'
  },
  {
    id: 'lead-02',
    name: 'Eliana Ferrin',
    phone: '+55 (16) 99344-9900',
    neighborhood: 'Jardim Botânico',
    city: 'Ribeirão Preto',
    stage: 'new',
    estimatedValue: 52000,
    productInterests: ['Mesa de Jantar Égyde'],
    notes: 'Perguntou valores e medidas da Mesa de Jantar via WhatsApp às 8:29 AM.',
    createdAt: '2026-10-09T08:29:00Z',
    updatedAt: '2026-10-09T08:29:00Z'
  },
  {
    id: 'lead-03',
    name: 'Tha (Thaís Interiores)',
    phone: '+55 (16) 99655-4422',
    neighborhood: 'Condomínio San Marco',
    city: 'Ribeirão Preto',
    stage: 'showroom_visit',
    estimatedValue: 45000,
    productInterests: ['Mesa de Jantar Pronta-Entrega'],
    notes: 'Interesse em peças de pronta-entrega no showroom da Av. Norma Valério Corrêa.',
    createdAt: '2026-10-09T06:20:00Z',
    updatedAt: '2026-10-09T06:20:00Z'
  }
];

// Dados 100% fieis à inbox real da Nexa no Meta Business Suite
export const INITIAL_CONVERSATIONS: MetaConversation[] = [
  {
    id: 'conv-douglas',
    channel: 'instagram',
    customerName: 'Douglas Oliveira Arquitetura | Ribeirão Preto',
    customerHandle: '@douglasoliveira',
    unreadCount: 0,
    lastMessageText: 'Reacted to your story 🔥',
    lastMessageTimestamp: '8:16 AM',
    assignedAgent: 'Raul (Nexa Concierge)',
    isPriority: true,
    labels: ['Priority', 'ad_id: 120240565618970086'],
    bio: 'Arquitetura | Interiores | Comercial. Ambientes elegantes, funcionais e atemporais.\nDouglas Oliveira Arquitetura | Ribeirão Preto',
    adId: '120240565618970086',
    leadStage: 'Mark as lead',
    notes: [
      'Arquiteto parceiro com forte atuação no Quinta do Golfe e Alphaville.',
      'Gosta de especificações com mármores nobres e linhos crus.'
    ],
    contextProduct: {
      id: 'mesa-egyde-01',
      name: 'Mesa de Jantar Égyde',
      price: 52000,
      image: '/images/salas-de-jantar/m1.webp'
    },
    messages: [
      { id: 'm1', sender: 'customer', text: '😍😍', timestamp: 'Jan 16, 2026, 10:35 AM' },
      { id: 'm2', sender: 'customer', text: '🎂🎉👏', timestamp: 'Jun 25, 2026, 7:04 PM' },
      { id: 'm3', sender: 'customer', text: 'Mentioned you in their story', timestamp: 'Jul 30, 2026, 9:15 PM', isStoryMention: true },
      { id: 'm4', sender: 'agent', text: 'Parabéns Henrique! ❤️', timestamp: 'Aug 4, 2026, 12:21 PM', storyReplyTo: '@Douglas Oliveira Arquitetura | Ribeirão Preto' },
      { id: 'm5', sender: 'customer', text: '👏🎉❤️', timestamp: 'Aug 27, 2026, 3:49 PM' },
      { id: 'm6', sender: 'customer', text: 'Mentioned you in their story', timestamp: 'Aug 27, 2026, 3:50 PM', isStoryMention: true },
      { id: 'm7', sender: 'customer', text: 'Reacted to @Douglas Oliveira Arquitetura | Ribeirão Preto story 👑', timestamp: 'Thu 8:52 AM', reaction: '👑' },
      { id: 'm8', sender: 'customer', text: 'Reacted to your story 🔥', timestamp: '8:16 AM', reaction: '🔥' }
    ]
  },
  {
    id: 'conv-cris-tavares',
    channel: 'whatsapp',
    customerName: 'Cris Tavares',
    customerHandle: '+55 (16) 99723-1104',
    unreadCount: 0,
    lastMessageText: 'You sent a photo.',
    lastMessageTimestamp: '9:02 AM',
    labels: ['whatsapp_ad', 'ad_id: 120240565618970086'],
    adId: '120240565618970086',
    contextProduct: {
      id: 'sofa-vesper-01',
      name: 'Sofá Modular Vesper',
      price: 34800,
      image: '/images/sofas/s1.webp'
    },
    messages: [
      { id: 'ct1', sender: 'customer', text: 'Olá, vi o anúncio do sofá modular e achei maravilhoso.', timestamp: '8:55 AM' },
      { id: 'ct2', sender: 'agent', text: 'Olá Cris! Seja bem-vinda à Nexa Interiores. Esse é o Sofá Vesper, com linho belga cru.', timestamp: '9:00 AM' },
      { id: 'ct3', sender: 'agent', text: 'You sent a photo.', timestamp: '9:02 AM' }
    ]
  },
  {
    id: 'conv-vinicius',
    channel: 'whatsapp',
    customerName: 'Vinicius',
    customerHandle: '+55 (16) 99845-6677',
    unreadCount: 1,
    lastMessageText: 'Isso... desse jeito',
    lastMessageTimestamp: '9:00 AM',
    labels: ['New customer'],
    messages: [
      { id: 'v1', sender: 'agent', text: 'Vinicius, conseguimos produzir a mesa com 3.20m mantendo a base cônica central.', timestamp: '8:58 AM' },
      { id: 'v2', sender: 'customer', text: 'Isso... desse jeito', timestamp: '9:00 AM' }
    ]
  },
  {
    id: 'conv-liegia',
    channel: 'whatsapp',
    customerName: 'Liegia',
    customerHandle: '+55 (16) 99611-2299',
    unreadCount: 0,
    lastMessageText: 'You sent a photo.',
    lastMessageTimestamp: '8:48 AM',
    labels: ['Showroom Visit'],
    messages: [
      { id: 'l1', sender: 'agent', text: 'You sent a photo.', timestamp: '8:48 AM' }
    ]
  },
  {
    id: 'conv-fernanda',
    channel: 'whatsapp',
    customerName: 'Fernanda',
    customerHandle: '+55 (16) 99788-4411',
    unreadCount: 0,
    lastMessageText: 'whatsapp... / ad_id...',
    lastMessageTimestamp: '8:45 AM',
    labels: ['whatsapp_ad', 'ad_id: 120240565618970086'],
    messages: [
      { id: 'f1', sender: 'customer', text: 'Olá! Gostaria de mais fotos dos tecidos disponíveis.', timestamp: '8:45 AM' }
    ]
  },
  {
    id: 'conv-heilen',
    channel: 'whatsapp',
    customerName: 'Heilen Pedido',
    customerHandle: '+55 (16) 99123-5588',
    unreadCount: 0,
    lastMessageText: 'Vou tirar sim',
    lastMessageTimestamp: '8:42 AM',
    labels: ['Pedido em andamento'],
    messages: [
      { id: 'h1', sender: 'agent', text: 'Heilen, consegue nos enviar as medidas exatas da parede principal do living?', timestamp: '8:35 AM' },
      { id: 'h2', sender: 'customer', text: 'Vou tirar sim', timestamp: '8:42 AM' }
    ]
  },
  {
    id: 'conv-eliana',
    channel: 'whatsapp',
    customerName: 'Eliana Ferrin',
    customerHandle: '+55 (16) 99344-9900',
    unreadCount: 1,
    lastMessageText: 'Quanto está essa mesa e as medidas? Pllsss',
    lastMessageTimestamp: '8:29 AM',
    labels: ['Interesse Mesa Égyde'],
    contextProduct: {
      id: 'mesa-egyde-01',
      name: 'Mesa de Jantar Égyde',
      price: 52000,
      image: '/images/salas-de-jantar/m1.webp'
    },
    messages: [
      { id: 'ef1', sender: 'customer', text: 'Quanto está essa mesa e as medidas? Pllsss', timestamp: '8:29 AM' }
    ]
  },
  {
    id: 'conv-padre-kleber',
    channel: 'instagram',
    customerName: 'Padre Kleber Tostes',
    customerHandle: '@padrekleber',
    unreadCount: 0,
    lastMessageText: 'Boa!',
    lastMessageTimestamp: '6:22 AM',
    messages: [
      { id: 'pk1', sender: 'agent', text: 'Abençoado dia, Padre Kleber! Sempre à disposição aqui no showroom.', timestamp: 'Yesterday' },
      { id: 'pk2', sender: 'customer', text: 'Boa!', timestamp: '6:22 AM' }
    ]
  },
  {
    id: 'conv-tha',
    channel: 'instagram',
    customerName: 'Tha (Thaís Interiores)',
    customerHandle: '@tha_interiores',
    unreadCount: 1,
    lastMessageText: 'Vcs tem mesa a pronta entrega no showroom...',
    lastMessageTimestamp: '6:20 AM',
    labels: ['Pronta-Entrega Showroom'],
    messages: [
      { id: 'th1', sender: 'customer', text: 'Vcs tem mesa a pronta entrega no showroom para entrega essa semana?', timestamp: '6:20 AM' }
    ]
  },
  {
    id: 'conv-joao-leandro',
    channel: 'whatsapp',
    customerName: 'João Leandro',
    customerHandle: '+55 (16) 99877-3312',
    unreadCount: 0,
    lastMessageText: 'Olá! Posso ter mais informações sobre isso?',
    lastMessageTimestamp: 'Thu',
    messages: [
      { id: 'jl1', sender: 'customer', text: 'Olá! Posso ter mais informações sobre isso?', timestamp: 'Thu' }
    ]
  },
  {
    id: 'conv-everty',
    channel: 'instagram',
    customerName: 'Everty Formagio | Projetos Arquitetônicos e...',
    customerHandle: '@evertyformagio.arq',
    unreadCount: 0,
    lastMessageText: 'Liked a message',
    lastMessageTimestamp: 'Thu',
    labels: ['Arquiteto Parceiro'],
    messages: [
      { id: 'ev1', sender: 'customer', text: 'Liked a message', timestamp: 'Thu' }
    ]
  },
  {
    id: 'conv-cris-mansur',
    channel: 'instagram',
    customerName: 'Cris Mansur',
    customerHandle: '@crismansur',
    unreadCount: 0,
    lastMessageText: 'Adorei as poltronas novas!',
    lastMessageTimestamp: 'Thu',
    labels: ['Priority', 'ad_id: 120240565618970086'],
    messages: [
      { id: 'cm1', sender: 'customer', text: 'Adorei as poltronas novas!', timestamp: 'Thu' }
    ]
  }
];

export const INITIAL_ARCHITECTS: ArchitectPartner[] = [
  {
    id: 'arch-douglas',
    name: 'Douglas Oliveira',
    office: 'Douglas Oliveira Arquitetura | Ribeirão Preto',
    phone: '+55 (16) 99877-2233',
    email: 'contato@douglasoliveira.arq.br',
    activeProjects: 5,
    totalVolume: 410000,
    rtEarned: 41000
  },
  {
    id: 'arch-everty',
    name: 'Everty Formagio',
    office: 'Everty Formagio Projetos Arquitetônicos',
    phone: '+55 (16) 99760-4411',
    email: 'everty@formagioarq.com.br',
    activeProjects: 3,
    totalVolume: 220000,
    rtEarned: 22000
  },
  {
    id: 'arch-01',
    name: 'Arq. Camila Rossi',
    office: 'Studio Rossi Arquitetura',
    phone: '+55 (16) 99788-0012',
    email: 'contato@camilarossi.arq.br',
    activeProjects: 4,
    totalVolume: 320000,
    rtEarned: 32000
  }
];
