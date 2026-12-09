(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={brand:{name:`Nexa Interiores`,company:`Nexa Interiores — Mobiliário de Alto Padrão`,city:`Ribeirão Preto, SP`,address:`Av. Norma Valério Corrêa, 316 — Jardim Botânico, Ribeirão Preto, SP · CEP 14021-614`,hours:`Seg a Sex, 09h às 19h · Sáb, 09h às 13h`,phone:`+55 (16) 99790-8686`,whatsappUrl:`https://wa.me/5516997908686?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20minha%20curadoria%20gratuita%20na%20Nexa%20Interiores.`,instagramUrl:`https://instagram.com/nexainteriores`,googleMapsUrl:`https://www.google.com/maps/place/Nexa+Interiores/@-21.2175562,-47.7908498,17z/data=!4m6!3m5!1s0x94b9b947a1b7e803:0x571dd4fdb6c91fd4!8m2!3d-21.2175562!4d-47.7908605!16s%2Fg%2F11z4xl8jn1`,email:`contato@nexainteriores.com.br`,site:`nexainteriores.com.br`,tagline:`Mobiliário exclusivo direto das feiras para a sua casa.`,honesty:`A Nexa Interiores é referência em mobiliário de alto padrão e curadoria de interiores gratuita no Jardim Botânico, em Ribeirão Preto. Peças selecionadas nas principais feiras internacionais e nacionais de design.`},currency:{code:`BRL`,symbol:`R$`},taxRate:0,freeShippingThreshold:0,promoCodes:{},shippingMethods:[{id:`standard`,name:`Entrega & montagem especializada`,detail:`Ribeirão Preto e região · sob agendamento`,price:0,freeOverThreshold:!0,minDays:5,maxDays:10},{id:`showroom`,name:`Conferência presencial no showroom`,detail:`Av. Norma Valério Corrêa, 316 · Jardim Botânico`,price:0,freeOverThreshold:!0,minDays:1,maxDays:2}],categories:[{id:`sofas`,name:`Sofás`,tab:`#A7BB8B`,tabText:`#13251E`,line:`Sofás modulares, retráteis e livings sob medida em tecidos nobres e design assinado.`},{id:`poltronas`,name:`Poltronas`,tab:`#3E5530`,tabText:`#13251E`,line:`Poltronas de design exclusivo, reclináveis, orgânicas e em fibra trançada.`},{id:`jantar`,name:`Mesas & Jantar`,tab:`#D3DB9E`,tabText:`#13251E`,line:`Mesas de jantar, centro e laterais em madeira nobre, mármore e pedra natural.`}],moods:[{id:`living`,label:`Sala de estar`},{id:`jantar`,label:`Jantar & convivência`},{id:`lounge`,label:`Lounge & leitura`},{id:`suite`,label:`Suíte master`},{id:`corporativo`,label:`Escritório executivo`}],priceBands:[{id:`sob-consulta`,label:`Valor sob consulta com assessoras`}],tones:[{id:`esmeralda`,label:`Verde & Sálvia`,hex:`#4D6B59`},{id:`linho`,label:`Linho & Natural`,hex:`#E6E2D8`},{id:`marfim`,label:`Bouclé & Off-White`,hex:`#F4EFEB`},{id:`caramelo`,label:`Terracota & Caramelo`,hex:`#9E5B32`},{id:`grafite`,label:`Grafite & Cinza`,hex:`#5A5D5E`},{id:`nogueira`,label:`Madeira & Nogueira`,hex:`#5C3826`},{id:`parana`,label:`Pedra Natural`,hex:`#EBEAE5`}],copy:{heroMast:[`Nexa`,`Interiores`],heroHeadline:`Mobiliário exclusivo direto das feiras para sua casa.`,heroBody:`Curadoria de interiores gratuita e móveis de alto padrão no Jardim Botânico, em Ribeirão Preto. Sofás, poltronas e salas de jantar selecionados a dedo nas principais feiras de design.`,heroPrimary:`Explorar acervo`,heroGhost:`Curadoria gratuita`,featuredEyebrow:`Destaque no showroom`,moodTitle:`Para qual ambiente você está compondo?`,moodSub:`Escolha um espaço abaixo para explorar sofás, poltronas e salas de jantar disponíveis no nosso showroom em Ribeirão Preto.`,noteParagraph:`Nascemos no coração de Ribeirão Preto para eliminar a distância entre as grandes feiras de design e a sua residência. Cada sofá, poltrona e mesa passa por nossa curadoria técnica — e oferecemos consultoria de interiores 100% gratuita para dimensionar, harmonizar tecidos e compor o seu espaço com precisão.`,bestsellersTitle:`Destaques do showroom`,bestsellersSub:`Peças reais expostas no nosso showroom no Jardim Botânico, selecionadas por clientes e arquitetos parceiros.`,statsTitle:`O rigor de uma curadoria sem atalhos.`,statsFooter:`Agendar visita ao showroom no Jardim Botânico →`,videosEyebrow:`Showroom em movimento`,videosTitle:`Veja detalhes, texturas e acabamentos de perto.`,videosSub:`Vídeos curtos do nosso showroom, tecidos, marcenaria e ambientes entregues em Ribeirão Preto.`,vennTitle:`Matéria-prima essencial`,vennDefault:`Selecione ou passe o cursor sobre um círculo para conhecer nossos materiais.`,vennCaptions:{madeira:`Lâminas naturais e madeira maciça selecionada — nogueira, carvalho e freijó trabalhados em marcenaria de precisão.`,marmore:`Pedras naturais e tampos especiais impermeabilizados com bordas bisotadas e acabamento refinado.`,tecidos:`Linhos, bouclé texturizado, veludos e couros naturais com costura artesanal e toque macio.`},letterTitle:`Agende sua curadoria gratuita.`,letterBody:`Fale diretamente com nossa equipe para agendar seu atendimento presencial no Jardim Botânico ou via WhatsApp.`,letterSuccess:`Recebemos seu contato. Nossa equipe de curadoria retornará em breve — ou fale agora pelo (16) 99790-8686.`},heroPhoto:{src:`./assets/nexa/hero-opt.webp`,width:1376,height:768,alt:`Showroom oficial da Nexa Interiores em Ribeirão Preto com sofá, poltronas e iluminação natural.`},featuredReel:{eyebrow:`Destaque no Instagram · @nexainteriores`,title:`Showroom Nexa em movimento`,caption:`Detalhes reais de tecidos, acabamentos e ambientes montados em Ribeirão Preto.`,poster:`./assets/nexa/poltronas/p5.webp`,mp4Url:`./assets/nexa/videos/showroom-reel.mp4`,instagramReelUrl:``,instagramUrl:`https://instagram.com/nexainteriores`},videos:[{id:`vid-showroom`,tag:`Showroom`,title:`Tour pelo Showroom no Jardim Botânico`,description:`Conheça nossa curadoria presencial na Av. Norma Valério Corrêa, 316 — ambientes completos de estar e jantar.`,poster:`./assets/nexa/hero-opt.webp`,videoUrl:``,ctaUrl:`https://instagram.com/nexainteriores`,ctaLabel:`Ver no Instagram`},{id:`vid-tecidos`,tag:`Tecidos & Acabamentos`,title:`Texturas, Costuras e Conforto dos Estofados`,description:`Detalhes de linhos, bouclé, espumas de alta resiliência e mecanismos retráteis e giratórios.`,poster:`./assets/nexa/sofas/s4.webp`,videoUrl:``,ctaUrl:`https://wa.me/5516997908686?text=Ol%C3%A1%2C%20gostaria%20de%20receber%20v%C3%ADdeos%20de%20sof%C3%A1s%20e%20tecidos%20da%20Nexa%20Interiores.`,ctaLabel:`Pedir vídeo no WhatsApp`},{id:`vid-entregas`,tag:`Ambientes & Entregas`,title:`Salas de Jantar e Entregas Realizadas`,description:`Mesas em madeira nobre e pedra natural harmonizadas com cadeiras autorais em projetos reais.`,poster:`./assets/nexa/salas-de-jantar/m1.webp`,videoUrl:``,ctaUrl:`https://wa.me/5516997908686?text=Ol%C3%A1%2C%20gostaria%20de%20ver%20v%C3%ADdeos%20de%20salas%20de%20jantar%20e%20entregas%20da%20Nexa%20Interiores.`,ctaLabel:`Pedir vídeo no WhatsApp`}],googleReviews:{profileUrl:`https://www.google.com/maps/place/Nexa+Interiores/@-21.2175562,-47.7908498,17z/data=!4m6!3m5!1s0x94b9b947a1b7e803:0x571dd4fdb6c91fd4!8m2!3d-21.2175562!4d-47.7908605!16s%2Fg%2F11z4xl8jn1`,averageRating:5,totalReviews:57,headline:`Avaliações verificadas no Google`,subtitle:`Confira a experiência real de quem visitou nosso showroom no Jardim Botânico e realizou a curadoria gratuita com a equipe Nexa.`,items:[]},shopPromises:[{icon:`promise-studio`,title:`Curadoria Gratuita`,body:`Especialistas auxiliam na paginação, medidas e escolha de tecidos e acabamentos sem nenhum custo adicional.`},{icon:`promise-dispatch`,title:`Entrega & Montagem`,body:`Atendimento próximo em Ribeirão Preto e região com agendamento e montagem cuidadosa no local.`},{icon:`promise-payment`,title:`Suporte a Arquitetos`,body:`Apoio dedicado para escritórios de arquitetura e design de interiores com amostras e especificações técnicas.`},{icon:`promise-return`,title:`Direto das Feiras`,body:`Peças selecionadas diretamente das maiores e mais recentes feiras de design e mobiliário de alto padrão.`}],founders:[{name:`Showroom no Jardim Botânico`,role:`Av. Norma Valério Corrêa, 316 · Ribeirão Preto`,image:`./assets/nexa/faxada.webp`,alt:`Fachada oficial do showroom da Nexa Interiores no Jardim Botânico em Ribeirão Preto.`,story:`Nosso showroom na Av. Norma Valério Corrêa, 316 foi concebido como um espaço acolhedor para experimentar tecidos, proporções e acabamentos de perto. Nossos especialistas oferecem curadoria de interiores 100% gratuita — presencialmente ou via WhatsApp.`},{name:`Direto das Maiores Feiras`,role:`Curadoria Exclusiva de Mobiliário`,image:`./assets/nexa/hero-opt.webp`,alt:`Living do showroom Nexa Interiores com mobiliário selecionado nas principais feiras de design.`,story:`Acompanhamos de perto as principais feiras de design moveleiro para trazer sofás, poltronas e salas de jantar com acabamento impecável e design contemporâneo para residências em Ribeirão Preto e região.`},{name:`Parceria com Arquitetos`,role:`Amostras · Especificação · Atendimento Dedicado`,image:`./assets/nexa/salas-de-jantar/m11.webp`,alt:`Ambiente de sala de jantar no showroom oficial da Nexa Interiores.`,story:`Atuamos junto a arquitetos e designers de interiores oferecendo atendimento personalizado, catálogo de tecidos e acabamentos e acompanhamento completo até a entrega final.`}],aboutPillars:[{num:`I.`,text:`Showroom no Jardim Botânico com curadoria de interiores 100% gratuita`,image:`./assets/nexa/faxada.webp`,alt:`Fachada do showroom Nexa Interiores em Ribeirão Preto.`},{num:`II.`,text:`Sofás modulares, retráteis e livings direto das maiores feiras de design`,image:`./assets/nexa/sofas/s4.webp`,alt:`Sofá em bouclé claro no showroom da Nexa Interiores.`},{num:`III.`,text:`Poltronas de design autoral com ergonomia calibrada e acabamentos nobres`,image:`./assets/nexa/poltronas/p5.webp`,alt:`Poltrona terracota com estrutura em madeira escura no showroom Nexa.`},{num:`IV.`,text:`Salas de jantar em madeira nobre e pedra natural com curadoria completa`,image:`./assets/nexa/salas-de-jantar/m10.webp`,alt:`Sala de jantar com mesa oval em pedra e cadeiras em madeira e linho.`}],products:[{id:`sofa-grafite`,name:`Sofá Retrátil Grafite`,category:`sofas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Revestimento`,variants:[{key:`grafite`,label:`Tecido Grafite Texturizado`,tone:`grafite`,price:0,stock:1},{key:`cinza-claro`,label:`Linho Cinza Claro`,tone:`linho`,price:0,stock:1}],photoVariant:`grafite`,rating:null,reviews:0,isNew:!1,featured:1,moods:[`living`,`lounge`],description:`Sofá retrátil de linhas contemporâneas com estofamento de alta resiliência, ideal para salas de estar que unem conforto profundo e sofisticação.`,details:[`Disponível sob medida em diferentes larguras e modulações`,`Variedade de tecidos nobres e tonalidades sob curadoria gratuita`,`Peça disponível para conferência presencial no showroom em Ribeirão Preto`],care:`Aspirar suavemente com bocal de cerdas macias. Consulte nossa equipe sobre impermeabilização.`,image:`./assets/nexa/sofas/s1.webp`,gallery:[`./assets/nexa/sofas/s1.webp`,`./assets/nexa/sofas/s6.webp`],imgPos:`50% 42%`,alt:`Sofá Retrátil Grafite exposto no showroom da Nexa Interiores em Ribeirão Preto.`},{id:`sofa-boucle`,name:`Sofá Bouclé Off-White`,category:`sofas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Revestimento`,variants:[{key:`boucle-off`,label:`Bouclé Off-White`,tone:`marfim`,price:0,stock:1},{key:`linho-claro`,label:`Linho Natural Claro`,tone:`linho`,price:0,stock:1}],photoVariant:`boucle-off`,rating:null,reviews:0,isNew:!0,featured:2,moods:[`living`,`lounge`],description:`Design orgânico e acolhedor revestido em bouclé claro, trazendo leveza arquitetônica e toque macio para livings integrados.`,details:[`Acabamento em bouclé ou linho com costura refinada`,`Dimensões personalizáveis conforme o layout do seu ambiente`,`Consultoria gratuita de medidas e harmonização com nossa equipe`],care:`Aspiração suave periódica; evitar produtos abrasivos.`,image:`./assets/nexa/sofas/s4.webp`,gallery:[`./assets/nexa/sofas/s4.webp`,`./assets/nexa/sofas/s7.webp`],imgPos:`50% 42%`,alt:`Sofá Bouclé Off-White no showroom da Nexa Interiores.`},{id:`sofa-menta`,name:`Sofá Living Verde Menta & Oliva`,category:`sofas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Revestimento`,variants:[{key:`verde-menta`,label:`Tecido Verde Menta`,tone:`esmeralda`,price:0,stock:1},{key:`canto-oliva`,label:`Modular de Canto Oliva`,tone:`esmeralda`,price:0,stock:1}],photoVariant:`verde-menta`,rating:null,reviews:0,isNew:!1,featured:3,moods:[`living`,`corporativo`],description:`Braços generosos, encosto confortável e paleta mineral suave que ancora salas amplas com personalidade atemporal.`,details:[`Opções reto ou modular de canto com chaise`,`Estrutura resistente em madeira certificada e espuma de alto conforto`,`Atendimento presencial e via WhatsApp para escolha de tecidos`],care:`Manutenção com aspirador suave; evitar exposição direta prolongada ao sol.`,image:`./assets/nexa/sofas/s2.webp`,gallery:[`./assets/nexa/sofas/s2.webp`,`./assets/nexa/sofas/s5.webp`],imgPos:`50% 42%`,alt:`Sofá Living Verde Menta no showroom oficial da Nexa Interiores.`},{id:`sofa-terracota`,name:`Sofá Modular de Canto Terracota`,category:`sofas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Revestimento`,variants:[{key:`terracota`,label:`Tecido Terracota`,tone:`caramelo`,price:0,stock:1},{key:`cinza-chaise`,label:`Modular com Chaise Cinza`,tone:`grafite`,price:0,stock:1}],photoVariant:`terracota`,rating:null,reviews:0,isNew:!0,featured:4,moods:[`living`,`lounge`],description:`Composição ampla em L que convida ao convívio e cria um ponto focal caloroso para livings contemporâneos.`,details:[`Modulação flexível para salas amplas e espaços integrados`,`Diversas opções de cores e texturas sob consulta`,`Acompanhamento completo de layout pela nossa curadoria gratuita`],care:`Aspirar semanalmente com bocal macio.`,image:`./assets/nexa/sofas/s3.webp`,gallery:[`./assets/nexa/sofas/s3.webp`,`./assets/nexa/sofas/s6.webp`,`./assets/nexa/sofas/s7.webp`],imgPos:`50% 42%`,alt:`Sofá Modular de Canto Terracota no showroom da Nexa Interiores.`},{id:`poltrona-terracota`,name:`Poltrona Terracota Design Autoral`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Modelo`,variants:[{key:`base-madeira`,label:`Terracota com Base em Madeira`,tone:`caramelo`,price:0,stock:1},{key:`organica-curva`,label:`Orgânica Curva Terracota`,tone:`caramelo`,price:0,stock:1}],photoVariant:`base-madeira`,rating:null,reviews:0,isNew:!1,featured:5,moods:[`living`,`lounge`,`suite`,`corporativo`],description:`Poltronas de presença marcante em tons terrosos quentes, unindo ergonomia envolvente, marcenaria refinada e estofamento de alto padrão.`,details:[`Disponível em modelos com estrutura em madeira escura ou volume orgânico estofado`,`Ideal para salas de estar, cantos de leitura, suítes e escritórios`,`Opções de tecidos e tonalidades sob curadoria gratuita`],care:`Limpar a estrutura com pano seco de microfibra e aspirar o tecido suavemente.`,image:`./assets/nexa/poltronas/p5.webp`,gallery:[`./assets/nexa/poltronas/p5.webp`,`./assets/nexa/poltronas/p6.webp`],imgPos:`50% 46%`,alt:`Poltrona Terracota com estrutura em madeira no showroom da Nexa Interiores.`},{id:`poltrona-fibra`,name:`Poltrona Balanço & Chaise em Fibra`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Modelo`,variants:[{key:`balanco-suspenso`,label:`Balanço Suspenso em Fibra`,tone:`linho`,price:0,stock:1},{key:`chaise-redonda`,label:`Chaise Redonda Trançada`,tone:`nogueira`,price:0,stock:1}],photoVariant:`balanco-suspenso`,rating:null,reviews:0,isNew:!1,featured:6,moods:[`lounge`,`suite`],description:`Trama artesanal em fibra com almofadas generosas de toque macio, perfeita para varandas gourmet integradas, jardins de inverno e lounges.`,details:[`Trançado artesanal resistente com estrutura de apoio estável`,`Almofadas amplas em tons neutros de fácil harmonização`,`Disponível para visitação no showroom da Nexa`],care:`Limpar a trama com pano levemente umedecido e sabão neutro.`,image:`./assets/nexa/poltronas/p1.webp`,gallery:[`./assets/nexa/poltronas/p1.webp`,`./assets/nexa/poltronas/p4.webp`],imgPos:`50% 44%`,alt:`Poltrona Balanço Suspensa em Fibra Trançada no showroom da Nexa Interiores.`},{id:`poltrona-reclinavel`,name:`Poltrona Reclinável Confort`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Revestimento`,variants:[{key:`cinza-claro`,label:`Tecido Cinza Claro`,tone:`grafite`,price:0,stock:1},{key:`creme-bege`,label:`Tecido Creme / Bege`,tone:`marfim`,price:0,stock:1}],photoVariant:`cinza-claro`,rating:null,reviews:0,isNew:!1,featured:7,moods:[`living`,`lounge`,`suite`],description:`Conforto ergonômico máximo com sistema reclinável suave e apoio para os pés, ideal para home theaters, salas de TV e descanso diário.`,details:[`Encosto acolchoado com apoio lombar e extensão de pernas`,`Disponível em tonalidades neutras sob consulta`,`Teste o conforto pessoalmente em nosso showroom no Jardim Botânico`],care:`Aspirar suavemente e utilizar limpeza a seco neutra quando necessário.`,image:`./assets/nexa/poltronas/p2.webp`,gallery:[`./assets/nexa/poltronas/p2.webp`,`./assets/nexa/poltronas/p3.webp`],imgPos:`50% 46%`,alt:`Poltrona Reclinável Confort no showroom da Nexa Interiores.`},{id:`jantar-redonda`,name:`Sala de Jantar Redonda Madeira & Pedra`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`madeira-escura`,label:`Madeira Nobre Escura`,tone:`nogueira`,price:0,stock:1},{key:`madeira-clara`,label:`Madeira Clara & Caramelo`,tone:`caramelo`,price:0,stock:1},{key:`tampo-claro`,label:`Tampo Claro & Base Canelada`,tone:`parana`,price:0,stock:1}],photoVariant:`madeira-escura`,rating:null,reviews:0,isNew:!1,featured:8,moods:[`jantar`],description:`Mesas de jantar redondas com bases esculturais que favorecem a integração e a conversa à mesa, acompanhadas por cadeiras de design ergonômico.`,details:[`Opções em madeira nobre ou tampo claro com base canelada`,`Conjuntos configuráveis para 4, 6 ou 8 lugares`,`Curadoria gratuita para harmonizar mesa, cadeiras e iluminação`],care:`Limpar com pano macio seco ou levemente umedecido com sabão neutro.`,image:`./assets/nexa/salas-de-jantar/m1.webp`,gallery:[`./assets/nexa/salas-de-jantar/m1.webp`,`./assets/nexa/salas-de-jantar/m3.webp`,`./assets/nexa/salas-de-jantar/m5.webp`],imgPos:`50% 42%`,alt:`Sala de Jantar Redonda em madeira nobre no showroom da Nexa Interiores.`},{id:`jantar-retangular-8`,name:`Sala de Jantar Retangular 8 Lugares`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`madeira-natural`,label:`Madeira Natural`,tone:`nogueira`,price:0,stock:1},{key:`madeira-linho`,label:`Madeira Clara & Cadeiras Linho`,tone:`linho`,price:0,stock:1}],photoVariant:`madeira-natural`,rating:null,reviews:0,isNew:!1,featured:9,moods:[`jantar`,`corporativo`],description:`Proporções amplas em madeira nobre para receber família e convidados com elegância e conforto absoluto.`,details:[`Tampo retangular em madeira de acabamento acetinado`,`Harmonização personalizada de cadeiras em tecido ou couro`,`Consulte medidas disponíveis sob encomenda ou pronta entrega`],care:`Utilizar pano macio seco e descansos para recipientes quentes.`,image:`./assets/nexa/salas-de-jantar/m2.webp`,gallery:[`./assets/nexa/salas-de-jantar/m2.webp`,`./assets/nexa/salas-de-jantar/m4.webp`,`./assets/nexa/salas-de-jantar/m13.webp`],imgPos:`50% 44%`,alt:`Sala de Jantar Retangular 8 Lugares no showroom da Nexa Interiores.`},{id:`jantar-nogueira`,name:`Sala de Jantar Nogueira Contemporânea`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`nogueira-branco`,label:`Nogueira & Cadeiras Claras`,tone:`nogueira`,price:0,stock:1},{key:`nogueira-caramelo`,label:`Nogueira & Cadeiras Caramelo`,tone:`caramelo`,price:0,stock:1}],photoVariant:`nogueira-branco`,rating:null,reviews:0,isNew:!1,featured:10,moods:[`jantar`,`corporativo`],description:`Presença marcante em lâmina de nogueira com base arquitetônica sólida e cadeiras que valorizam o conforto em longos encontros.`,details:[`Acabamento refinado em madeira nobre de tom profundo`,`Opções de cadeiras estofadas em linho claro ou tons caramelo`,`Montagem assistida em Ribeirão Preto e região`],care:`Flanela macia seca; evitar produtos à base de álcool ou solventes.`,image:`./assets/nexa/salas-de-jantar/m6.webp`,gallery:[`./assets/nexa/salas-de-jantar/m6.webp`,`./assets/nexa/salas-de-jantar/m7.webp`,`./assets/nexa/salas-de-jantar/m8.webp`],imgPos:`50% 44%`,alt:`Sala de Jantar Nogueira Contemporânea no showroom da Nexa Interiores.`},{id:`jantar-base-ripada`,name:`Sala de Jantar Base Ripada & Natural`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`base-ripada`,label:`Base Ripada Escultural`,tone:`nogueira`,price:0,stock:1},{key:`natural-6`,label:`Madeira Natural 6 Lugares`,tone:`linho`,price:0,stock:1}],photoVariant:`base-ripada`,rating:null,reviews:0,isNew:!0,featured:11,moods:[`jantar`],description:`Marcenaria de destaque com base ripada geométrica e tampo de linhas leves, trazendo sofisticação contemporânea para a sala de jantar.`,details:[`Base escultural em madeira ripada com excelente estabilidade`,`Combina com cadeiras leves de encosto anatômico`,`Disponível para especificação com nossa curadoria gratuita`],care:`Pano macio seco na madeira e aspiração leve nas cadeiras.`,image:`./assets/nexa/salas-de-jantar/m9.webp`,gallery:[`./assets/nexa/salas-de-jantar/m9.webp`,`./assets/nexa/salas-de-jantar/m12.webp`],imgPos:`50% 44%`,alt:`Sala de Jantar Base Ripada no showroom da Nexa Interiores.`},{id:`jantar-oval-organica`,name:`Sala de Jantar Oval Orgânica`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`oval-pedra`,label:`Tampo Oval Pedra & Madeira`,tone:`parana`,price:0,stock:1},{key:`oval-clara`,label:`Tampo Oval Madeira Clara`,tone:`linho`,price:0,stock:1},{key:`oval-escura`,label:`Tampo Oval Madeira Escura`,tone:`nogueira`,price:0,stock:1}],photoVariant:`oval-pedra`,rating:null,reviews:0,isNew:!0,featured:12,moods:[`jantar`],description:`Geometria oval suave que favorece a circulação e o convívio, disponível em tampo de pedra natural ou madeira nobre com cadeiras de encosto curvo.`,details:[`Formato oval orgânico sem quinas vivas, ideal para circulação fluida`,`Disponível em tampo pedra natural, madeira clara ou madeira escura`,`Personalizável em medidas e tecidos das cadeiras com nossa curadoria`],care:`Sabão neutro e pano úmido na pedra; pano seco nas bordas em madeira.`,image:`./assets/nexa/salas-de-jantar/m10.webp`,gallery:[`./assets/nexa/salas-de-jantar/m10.webp`,`./assets/nexa/salas-de-jantar/m11.webp`,`./assets/nexa/salas-de-jantar/m14.webp`,`./assets/nexa/salas-de-jantar/m15.webp`],imgPos:`50% 50%`,alt:`Sala de Jantar Oval Orgânica no showroom da Nexa Interiores.`},{id:`sofa-cosmopolitan`,name:`Sofá Cosmopolitan 3,00m com Chaise`,category:`sofas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Configuração`,variants:[{key:`chaise-180`,label:`3,00m c/ Chaise 1,80m · Ilha Bela`,tone:`esmeralda`,price:0,stock:1}],photoVariant:`chaise-180`,rating:null,reviews:0,isNew:!0,featured:101,moods:[`living`,`lounge`],description:`Sofá modular de alto padrão assinado pela Ilha Bela Estofados, com 3,00 m de largura e chaise generosa de 1,80 m — disponível no showroom.`,details:[`Fabricante: Ilha Bela Estofados`,`Medida disponível no showroom: 3,00 m com chaise de 1,80 m`,`Personalizável em tecidos e medidas via curadoria gratuita`],care:`Aspirar suavemente com bocal de cerdas macias.`,image:`./assets/nexa/catalogo/sofa-cosmopolitan.webp`,gallery:[`./assets/nexa/catalogo/sofa-cosmopolitan.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Sofá Cosmopolitan 3,00m com Chaise 1,80m — Ilha Bela na Nexa Interiores.`},{id:`sofa-lucia`,name:`Sofá Lucía 2,70m com Capa`,category:`sofas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Configuração`,variants:[{key:`270-capa`,label:`2,70m · Ilha Bela`,tone:`linho`,price:0,stock:1}],photoVariant:`270-capa`,rating:null,reviews:0,isNew:!0,featured:102,moods:[`living`,`lounge`],description:`Elegância descontraída com capa removível em tecido nobre e módulos amplos da Ilha Bela Estofados — disponível no showroom.`,details:[`Fabricante: Ilha Bela Estofados`,`Medida disponível no showroom: 2,70 m`,`Capa de caimento fluido e fácil manutenção`],care:`Seguir orientação de lavagem da etiqueta do tecido escolhido.`,image:`./assets/nexa/catalogo/sofa-lucia.webp`,gallery:[`./assets/nexa/catalogo/sofa-lucia.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Sofá Lucía 2,70m — Ilha Bela na Nexa Interiores.`},{id:`sofa-taurus`,name:`Sofá Taurus 2,70m Retrátil`,category:`sofas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Configuração`,variants:[{key:`270-mod`,label:`2,70m (2 mód. 1,20m + braços) · Prime`,tone:`grafite`,price:0,stock:1}],photoVariant:`270-mod`,rating:null,reviews:0,isNew:!1,featured:13,moods:[`living`,`lounge`],description:`Sofá retrátil de alto conforto da linha Prime, com dois módulos amplos de 1,20 m e acabamento contemporâneo — disponível no showroom.`,details:[`Fabricante: Prime Estofados`,`Medida disponível no showroom: 2,70 m (2 módulos de 1,20 m + braços)`,`Teste o conforto presencialmente no Jardim Botânico`],care:`Aspirar periodicamente com bocal macio.`,image:`./assets/nexa/catalogo/sofa-taurus.webp`,gallery:[`./assets/nexa/catalogo/sofa-taurus.webp`],imgPos:`50% 50%`,alt:`Sofá Taurus 2,70m — Prime na Nexa Interiores.`},{id:`sofa-bergamo`,name:`Sofá Bérgamo 2,40m em Couro`,category:`sofas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Revestimento`,variants:[{key:`couro-b201`,label:`Couro B-201 · 2,40m · Scala`,tone:`marfim`,price:0,stock:1}],photoVariant:`couro-b201`,rating:null,reviews:0,isNew:!1,featured:14,moods:[`living`,`corporativo`],description:`Sofá revestido em couro legítimo da Scala, com proporções generosas de 2,40 m e acabamento refinado — disponível no showroom.`,details:[`Fabricante: Scala`,`Medida disponível no showroom: 2,40 m · Couro B-201`,`Possibilidade de composição com Poltrona e Puff Bérgamo`],care:`Hidratação periódica recomendada para couro natural.`,image:`./assets/nexa/catalogo/sofa-bergamo.webp`,gallery:[`./assets/nexa/catalogo/sofa-bergamo.webp`],imgPos:`50% 50%`,alt:`Sofá Bérgamo 2,40m em Couro — Scala na Nexa Interiores.`},{id:`poltrona-elipse`,name:`Poltrona Elipse — Seiva`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`caramelo-155b`,label:`Braço Couríssimo Caramelo 155B · 2 un.`,tone:`caramelo`,price:0,stock:2}],photoVariant:`caramelo-155b`,rating:null,reviews:0,isNew:!0,featured:15,moods:[`living`,`lounge`,`suite`,`corporativo`],description:`Poltrona de design assinado da Móveis Seiva, com estrutura escultural em madeira e braços com detalhe em couríssimo caramelo — 2 unidades no showroom.`,details:[`Fabricante: Móveis Seiva`,`Acabamento disponível: Braço Couríssimo Caramelo 155B (2 unidades)`,`Pronta entrega sujeita à conferência no showroom`],care:`Pano macio seco na madeira e limpeza suave no estofado.`,image:`./assets/nexa/catalogo/poltrona-elipse.webp`,gallery:[`./assets/nexa/catalogo/poltrona-elipse.webp`],imgPos:`50% 50%`,alt:`Poltrona Elipse — Móveis Seiva na Nexa Interiores.`},{id:`poltrona-alfa`,name:`Poltrona Alfa Reclinável Two Way`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Modelo`,variants:[{key:`two-way-fx`,label:`Reclinável Two Way FX C · Recliners`,tone:`linho`,price:0,stock:1}],photoVariant:`two-way-fx`,rating:null,reviews:0,isNew:!1,featured:16,moods:[`living`,`lounge`,`suite`],description:`Poltrona reclinável de alto padrão da Recliners com sistema Two Way, ergonomia avançada e máximo conforto — disponível no showroom.`,details:[`Fabricante: Recliners`,`Modelo disponível: Alfa Reclinável Two Way FX C`,`Experimente o mecanismo reclinável presencialmente na loja`],care:`Limpeza com pano macio levemente umedecido.`,image:`./assets/nexa/catalogo/poltrona-alfa.webp`,gallery:[`./assets/nexa/catalogo/poltrona-alfa.webp`],imgPos:`50% 50%`,alt:`Poltrona Alfa Reclinável Two Way — Recliners na Nexa Interiores.`},{id:`poltrona-oasis`,name:`Poltrona Oásis Cinamomo — Marcobin`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`tec-1004`,label:`Cinamomo / Tec. 1004 · Marcobin`,tone:`marfim`,price:0,stock:1},{key:`tec-546`,label:`Cinamomo / Tec. 546 · Marcobin`,tone:`linho`,price:0,stock:1}],photoVariant:`tec-1004`,rating:null,reviews:0,isNew:!0,featured:17,moods:[`living`,`lounge`,`suite`],description:`Design orgânico e artesanal da Coleção Raízes da Marcobin, com estrutura em madeira maciça cinamomo de traços fluidos — 2 unidades em estoque.`,details:[`Fabricante: Marcobin (Coleção Raízes)`,`Acabamentos em estoque: Cinamomo Tec. 1004 e Tec. 546`,`Peça de assinatura com conforto envolvente`],care:`Flanela macia seca na madeira e aspiração leve no tecido.`,image:`./assets/nexa/catalogo/poltrona-oasis.webp`,gallery:[`./assets/nexa/catalogo/poltrona-oasis.webp`],imgFit:`contain`,imgBg:`#111111`,alt:`Poltrona Oásis Cinamomo — Marcobin na Nexa Interiores.`},{id:`poltrona-nantes`,name:`Poltrona Nantes Giratória — Lanfer`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Revestimento`,variants:[{key:`b486-g1`,label:`Giratória · Tec. B486 G-1 · 2 un.`,tone:`esmeralda`,price:0,stock:2}],photoVariant:`b486-g1`,rating:null,reviews:0,isNew:!1,featured:103,moods:[`living`,`lounge`,`suite`,`corporativo`],description:`Silhueta compacta e acolhedora com base giratória da Lanfer Estofados — 2 unidades disponíveis no showroom.`,details:[`Fabricante: Lanfer Estofados`,`Disponível no showroom: 2 unidades no Tec. B486 G-1`,`Base giratória silenciosa ideal para livings e lounges`],care:`Aspirar suavemente semanalmente.`,image:`./assets/nexa/catalogo/poltrona-nantes.webp`,gallery:[`./assets/nexa/catalogo/poltrona-nantes.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Poltrona Nantes Giratória — Lanfer na Nexa Interiores.`},{id:`poltrona-brazuca`,name:`Poltrona Brazuca — Volttoni`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`castanho-526`,label:`Castanho 526 G-5 · Fita Marrom · Volttoni`,tone:`nogueira`,price:0,stock:1}],photoVariant:`castanho-526`,rating:null,reviews:0,isNew:!1,featured:104,moods:[`living`,`lounge`,`suite`],description:`Marcenaria brasileira de destaque da Volttoni em acabamento castanho com fita marrom — disponível no showroom com Puff Brazuca coordenado.`,details:[`Fabricante: Volttoni`,`Acabamento disponível: Castanho · Tecido 526 G-5 · Fita Marrom`,`Acompanha opção de Puff Brazuca no mesmo acabamento`],care:`Limpar a madeira com pano seco macio.`,image:`./assets/nexa/catalogo/poltrona-brazuca.webp`,gallery:[`./assets/nexa/catalogo/poltrona-brazuca.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Poltrona Brazuca — Volttoni na Nexa Interiores.`},{id:`poltrona-nimbus`,name:`Poltrona Nimbus — Volttoni`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`natural-501`,label:`Natural · Tec. 501 G-5 · 2 un.`,tone:`linho`,price:0,stock:2}],photoVariant:`natural-501`,rating:null,reviews:0,isNew:!0,featured:105,moods:[`living`,`lounge`,`suite`],description:`Peça premiada da Volttoni com formas orgânicas leves em madeira natural — 2 unidades disponíveis no showroom (com puffs redondos e retangulares Nimbus).`,details:[`Fabricante: Volttoni`,`Acabamento disponível: Madeira Natural · Tecido 501 G-5 (2 unidades)`,`Disponível também com Puff Nimbus Redondo e Retangular`],care:`Aspirar suavemente e limpar a madeira com flanela seca.`,image:`./assets/nexa/catalogo/poltrona-nimbus.webp`,gallery:[`./assets/nexa/catalogo/poltrona-nimbus.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Poltrona Nimbus — Volttoni na Nexa Interiores.`},{id:`poltrona-bh`,name:`Poltrona BH Laminada — Volttoni`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`natural-498`,label:`Laminada Natural · 498 G-4 · 2 un.`,tone:`nogueira`,price:0,stock:2}],photoVariant:`natural-498`,rating:null,reviews:0,isNew:!1,featured:106,moods:[`living`,`lounge`,`corporativo`],description:`Linhas limpas e encosto envolvente em madeira laminada natural da Volttoni — 2 unidades disponíveis no showroom.`,details:[`Fabricante: Volttoni`,`Acabamento disponível: Laminada Natural · Tecido 498 G-4 (2 unidades)`,`Excelente para salas de estar, recepções e escritórios`],care:`Limpeza com pano seco na madeira.`,image:`./assets/nexa/catalogo/poltrona-bh.webp`,gallery:[`./assets/nexa/catalogo/poltrona-bh.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Poltrona BH Laminada — Volttoni na Nexa Interiores.`},{id:`poltrona-bergamo`,name:`Poltrona Bérgamo em Couro — Scala`,category:`poltronas`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Revestimento`,variants:[{key:`couro-b201`,label:`Couro B-201 · Scala`,tone:`marfim`,price:0,stock:1}],photoVariant:`couro-b201`,rating:null,reviews:0,isNew:!1,featured:18,moods:[`living`,`corporativo`],description:`Poltrona em couro natural da linha Bérgamo (Scala), perfeita em conjunto com o Sofá e Puff Bérgamo — disponível no showroom.`,details:[`Fabricante: Scala`,`Acabamento disponível: Couro B-201`,`Acabamento clássico com conforto de alto padrão`],care:`Hidratação periódica de couro natural.`,image:`./assets/nexa/catalogo/poltrona-bergamo.webp`,gallery:[`./assets/nexa/catalogo/poltrona-bergamo.webp`],imgPos:`50% 50%`,alt:`Poltrona Bérgamo em Couro — Scala na Nexa Interiores.`},{id:`mesa-sira`,name:`Mesa de Jantar Sira 2,20m Orgânica`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`pedra-220`,label:`2,20 × 1,20m · Orgânica TS Pedra · Martteleto`,tone:`parana`,price:0,stock:1}],photoVariant:`pedra-220`,rating:null,reviews:0,isNew:!0,featured:19,moods:[`jantar`],description:`Mesa de jantar orgânica de alto impacto da Martteleto com tampo em pedra natural e bases colunares esculturais — disponível no showroom.`,details:[`Fabricante: Martteleto`,`Medida disponível no showroom: 2,20 × 1,20 m · Orgânica TS Pedra`,`Peça protagonista para salas de jantar contemporâneas`],care:`Pano macio levemente umedecido com sabão neutro.`,image:`./assets/nexa/catalogo/mesa-sira.webp`,gallery:[`./assets/nexa/catalogo/mesa-sira.webp`],imgPos:`50% 50%`,alt:`Mesa de Jantar Sira 2,20m Orgânica — Martteleto na Nexa Interiores.`},{id:`mesa-satoru`,name:`Mesa de Jantar Satoru 2,50m — Volttoni`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`nogueira-bronze`,label:`2,50 × 1,15m · Nogueira & Metal Bronze`,tone:`nogueira`,price:0,stock:1}],photoVariant:`nogueira-bronze`,rating:null,reviews:0,isNew:!1,featured:107,moods:[`jantar`,`corporativo`],description:`Mesa de jantar de linhas arquitetônicas da Volttoni em nogueira com detalhes em metal bronze — disponível no showroom com Aparador Satoru coordenado.`,details:[`Fabricante: Volttoni`,`Medida disponível: 2,50 × 1,15 m · Tampo Liso Nogueira · Metal Bronze`,`Combina com Aparador Satoru 1,35 m disponível na loja`],care:`Flanela macia seca; evitar produtos abrasivos.`,image:`./assets/nexa/catalogo/mesa-satoru.webp`,gallery:[`./assets/nexa/catalogo/mesa-satoru.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Mesa de Jantar Satoru 2,50m — Volttoni na Nexa Interiores.`},{id:`mesa-atlas`,name:`Mesa de Jantar Atlas 2,40m — Volttoni`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`carvalho-natural`,label:`2,40 × 1,20m · Carvalho Natural · Volttoni`,tone:`linho`,price:0,stock:1}],photoVariant:`carvalho-natural`,rating:null,reviews:0,isNew:!1,featured:20,moods:[`jantar`],description:`Mesa de jantar imponente da Volttoni em carvalho natural de 2,40 m — linha completa disponível no showroom com Aparador e Mesas de Centro Atlas.`,details:[`Fabricante: Volttoni`,`Medida disponível: 2,40 × 1,20 m · Carvalho Natural`,`Linha Atlas completa disponível (Aparador + Mesas de Centro)`],care:`Limpar com pano macio seco.`,image:`./assets/nexa/catalogo/mesa-atlas.webp`,gallery:[`./assets/nexa/catalogo/mesa-atlas.webp`],imgPos:`50% 50%`,alt:`Mesa de Jantar Atlas 2,40m — Volttoni na Nexa Interiores.`},{id:`mesa-mira`,name:`Mesa de Jantar Mira Redonda 1,36m`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`jequitiba-nogueira`,label:`Ø 1,36m · Jequitibá / Nogueira · Volttoni`,tone:`nogueira`,price:0,stock:1}],photoVariant:`jequitiba-nogueira`,rating:null,reviews:0,isNew:!1,featured:108,moods:[`jantar`],description:`Mesa redonda de base cônica minimalista da Volttoni com tampo laminado em jequitibá/nogueira — disponível no showroom.`,details:[`Fabricante: Volttoni`,`Medida disponível: Redonda 1,36 m · Jequitibá / Nogueira`,`Ideal para 4 a 6 lugares com excelente circulação`],care:`Pano macio seco na madeira.`,image:`./assets/nexa/catalogo/mesa-mira.webp`,gallery:[`./assets/nexa/catalogo/mesa-mira.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Mesa de Jantar Mira Redonda 1,36m — Volttoni na Nexa Interiores.`},{id:`mesa-venus`,name:`Mesa de Jantar Venus 2,20m — Asterope`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`capuccino`,label:`2,20 × 1,10m · Madeira Capuccino · Asterope`,tone:`nogueira`,price:0,stock:1}],photoVariant:`capuccino`,rating:null,reviews:0,isNew:!1,featured:109,moods:[`jantar`],description:`Mesa de jantar com base ripada geométrica da Asterope em madeira capuccino — disponível no showroom com cadeiras Suprema e Dina.`,details:[`Fabricante: Asterope`,`Medida disponível: 2,20 × 1,10 m · Madeira Capuccino (Cód. 1117)`,`Harmoniza com cadeiras Asterope disponíveis no showroom`],care:`Pano macio seco ou levemente umedecido.`,image:`./assets/nexa/catalogo/mesa-venus.webp`,gallery:[`./assets/nexa/catalogo/mesa-venus.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Mesa de Jantar Venus 2,20m — Asterope na Nexa Interiores.`},{id:`mesa-izza`,name:`Mesa de Jantar Izza 1,80m — D'Jorge`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Medida`,variants:[{key:`180x110`,label:`1,80 × 1,10m · D'Jorge`,tone:`nogueira`,price:0,stock:1}],photoVariant:`180x110`,rating:null,reviews:0,isNew:!1,featured:21,moods:[`jantar`],description:`Mesa de jantar contemporânea da D'Jorge com base geométrica em madeira e tampo refinado — disponível no showroom.`,details:[`Fabricante: D'Jorge`,`Medida disponível no showroom: 1,80 × 1,10 m`,`Ideal para 6 lugares com presença marcante`],care:`Limpar com flanela macia e sabão neutro.`,image:`./assets/nexa/catalogo/mesa-izza.webp`,gallery:[`./assets/nexa/catalogo/mesa-izza.webp`],imgPos:`50% 50%`,alt:`Mesa de Jantar Izza 1,80m — D'Jorge na Nexa Interiores.`},{id:`mesa-edy`,name:`Mesa de Jantar Edy 2,40m — D'Jorge`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`cinamomo-pinhao`,label:`2,40 × 1,20m · Cinamomo Pinhão · D'Jorge`,tone:`nogueira`,price:0,stock:1}],photoVariant:`cinamomo-pinhao`,rating:null,reviews:0,isNew:!1,featured:22,moods:[`jantar`],description:`Mesa de jantar retangular de 2,40 m com canto copo em cinamomo pinhão da D'Jorge — disponível em estoque.`,details:[`Fabricante: D'Jorge`,`Medida disponível: 2,40 × 1,20 × 0,78 m · Canto Copo · Cinamomo Pinhão`,`Acomoda 8 lugares com conforto`],care:`Pano macio seco na madeira.`,image:`./assets/nexa/catalogo/mesa-edy.webp`,gallery:[`./assets/nexa/catalogo/mesa-edy.webp`],imgFit:`contain`,imgBg:`#111111`,alt:`Mesa de Jantar Edy 2,40m — D'Jorge na Nexa Interiores.`},{id:`mesa-centro-kenzo`,name:`Mesa de Centro Kenzo — Volttoni`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`cinamomo-bronze`,label:`Cinamomo Natural · Metal Bronze · Volttoni`,tone:`linho`,price:0,stock:1}],photoVariant:`cinamomo-bronze`,rating:null,reviews:0,isNew:!1,featured:110,moods:[`living`,`lounge`],description:`Mesa de centro de design leve em cinamomo natural com detalhe em metal bronze da Volttoni — disponível no showroom.`,details:[`Fabricante: Volttoni`,`Acabamento disponível: Cinamomo Natural · Metal Bronze`,`Peça versátil para livings contemporâneos`],care:`Flanela macia seca.`,image:`./assets/nexa/catalogo/mesa-centro-kenzo.webp`,gallery:[`./assets/nexa/catalogo/mesa-centro-kenzo.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Mesa de Centro Kenzo — Volttoni na Nexa Interiores.`},{id:`mesa-centro-minori`,name:`Mesas de Centro Minori (Alta & Baixa)`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Altura`,variants:[{key:`minori-alta`,label:`Minori Alta · Carvalho Natural · Volttoni`,tone:`linho`,price:0,stock:1},{key:`minori-baixa`,label:`Minori Baixa · Carvalho Natural · Volttoni`,tone:`linho`,price:0,stock:1}],photoVariant:`minori-alta`,rating:null,reviews:0,isNew:!1,featured:111,moods:[`living`,`lounge`],description:`Dupla de mesas de centro sobrepostas em carvalho natural e estrutura esguia da Volttoni — disponíveis no showroom.`,details:[`Fabricante: Volttoni`,`Disponíveis no showroom: Minori Alta e Minori Baixa em Carvalho Natural`,`Podem ser usadas juntas em composição ou separadas`],care:`Flanela macia seca.`,image:`./assets/nexa/catalogo/mesa-centro-minori.webp`,gallery:[`./assets/nexa/catalogo/mesa-centro-minori.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Mesas de Centro Minori — Volttoni na Nexa Interiores.`},{id:`mesa-wine`,name:`Mesas Wine (Centro & Laterais) — Volttoni`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Modelo`,variants:[{key:`centro-baixa`,label:`Mesa de Centro Baixa · Jequitibá/Nogueira`,tone:`nogueira`,price:0,stock:1},{key:`lateral-alta`,label:`Mesa Lateral Alta · Jequitibá/Nogueira`,tone:`nogueira`,price:0,stock:1},{key:`lateral-baixa`,label:`Mesa Lateral Baixa · Jequitibá/Nogueira`,tone:`nogueira`,price:0,stock:1}],photoVariant:`centro-baixa`,rating:null,reviews:0,isNew:!1,featured:112,moods:[`living`,`lounge`,`suite`],description:`Linha Wine da Volttoni em formato orgânico triangular com acabamento em jequitibá/nogueira — versões de centro e laterais no showroom.`,details:[`Fabricante: Volttoni`,`Disponíveis no showroom: Centro Baixa, Lateral Alta e Lateral Baixa`,`Acabamento: Jequitibá / Nogueira`],care:`Flanela macia seca.`,image:`./assets/nexa/catalogo/mesa-centro-wine.webp`,gallery:[`./assets/nexa/catalogo/mesa-centro-wine.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Mesas Wine — Volttoni na Nexa Interiores.`},{id:`mesa-centro-rina`,name:`Mesa de Centro Rina — Volttoni`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Acabamento`,variants:[{key:`rina-menor`,label:`Rina Menor · Carvalho Natural · Volttoni`,tone:`linho`,price:0,stock:1}],photoVariant:`rina-menor`,rating:null,reviews:0,isNew:!1,featured:113,moods:[`living`,`lounge`],description:`Mesa de centro de desenho orgânico alongado em carvalho natural da Volttoni — disponível no showroom.`,details:[`Fabricante: Volttoni`,`Acabamento disponível: Rina Menor · Carvalho Natural`,`Composição fluida para livings modernos`],care:`Flanela macia seca.`,image:`./assets/nexa/catalogo/mesa-centro-rina.webp`,gallery:[`./assets/nexa/catalogo/mesa-centro-rina.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Mesa de Centro Rina — Volttoni na Nexa Interiores.`},{id:`mesa-lateral-hana`,name:`Mesas Laterais Hana (Alta, Média & Baixa)`,category:`jantar`,price:0,compareAt:null,discountPct:0,priceOnRequest:!0,axis:`Altura`,variants:[{key:`hana-alta`,label:`Hana Alta · Jequitibá Natural`,tone:`nogueira`,price:0,stock:1},{key:`hana-media`,label:`Hana Média · Jequitibá Natural`,tone:`nogueira`,price:0,stock:1},{key:`hana-baixa`,label:`Hana Baixa · Jequitibá Natural`,tone:`nogueira`,price:0,stock:1}],photoVariant:`hana-alta`,rating:null,reviews:0,isNew:!1,featured:114,moods:[`living`,`lounge`,`suite`],description:`Trio escultural de mesas laterais torneadas em jequitibá natural da Volttoni — todas as três alturas disponíveis no showroom.`,details:[`Fabricante: Volttoni`,`Disponíveis no showroom: Hana Alta, Média e Baixa em Jequitibá Natural`,`Borda sutilmente elevada tipo bandeja`],care:`Flanela macia seca.`,image:`./assets/nexa/catalogo/mesa-lateral-hana.webp`,gallery:[`./assets/nexa/catalogo/mesa-lateral-hana.webp`],imgFit:`contain`,imgBg:`#ffffff`,alt:`Mesas Laterais Hana — Volttoni na Nexa Interiores.`}],testimonials:[],states:[{code:`AC`,name:`Acre`},{code:`AL`,name:`Alagoas`},{code:`AP`,name:`Amapá`},{code:`AM`,name:`Amazonas`},{code:`BA`,name:`Bahia`},{code:`CE`,name:`Ceará`},{code:`DF`,name:`Distrito Federal`},{code:`ES`,name:`Espírito Santo`},{code:`GO`,name:`Goiás`},{code:`MA`,name:`Maranhão`},{code:`MT`,name:`Mato Grosso`},{code:`MS`,name:`Mato Grosso do Sul`},{code:`MG`,name:`Minas Gerais`},{code:`PA`,name:`Pará`},{code:`PB`,name:`Paraíba`},{code:`PR`,name:`Paraná`},{code:`PE`,name:`Pernambuco`},{code:`PI`,name:`Piauí`},{code:`RJ`,name:`Rio de Janeiro`},{code:`RN`,name:`Rio Grande do Norte`},{code:`RS`,name:`Rio Grande do Sul`},{code:`RO`,name:`Rondônia`},{code:`RR`,name:`Roraima`},{code:`SC`,name:`Santa Catarina`},{code:`SP`,name:`São Paulo`},{code:`SE`,name:`Sergipe`},{code:`TO`,name:`Tocantins`}]},t=!1;function n(){t||typeof window>`u`||(t=!0)}function r(e,t={}){typeof window<`u`&&(typeof window.gtag==`function`&&window.gtag(`event`,e,t),typeof window.fbq==`function`&&(e===`whatsapp_click`||e===`generate_lead`?window.fbq(`track`,`Contact`,t):e===`view_item`&&window.fbq(`track`,`ViewContent`,t)))}function i(e){if(typeof document>`u`||!e)return;let t=Number(e.averageRating),n=Number(e.totalReviews);if(!t||!n)return;let r=document.getElementById(`nexa-aggregate-rating-ld`);r&&r.remove();let i={"@context":`https://schema.org`,"@type":`FurnitureStore`,"@id":`https://nexainteriores.com.br/#organization`,name:`Nexa Interiores`,aggregateRating:{"@type":`AggregateRating`,ratingValue:t.toFixed(1),reviewCount:String(n),bestRating:`5`,worstRating:`1`}};Array.isArray(e.items)&&e.items.length&&(i.review=e.items.map(e=>({"@type":`Review`,author:{"@type":`Person`,name:e.name},reviewRating:{"@type":`Rating`,ratingValue:String(e.rating||5),bestRating:`5`},reviewBody:e.quote})));let a=document.createElement(`script`);a.id=`nexa-aggregate-rating-ld`,a.type=`application/ld+json`,a.textContent=JSON.stringify(i),document.head.appendChild(a)}var a=window.matchMedia(`(prefers-reduced-motion: reduce)`),o=()=>a.matches,s=new Intl.NumberFormat(`pt-BR`,{style:`currency`,currency:`BRL`}),c=new Intl.NumberFormat(`pt-BR`,{style:`currency`,currency:`BRL`,maximumFractionDigits:0}),l=new Intl.DateTimeFormat(`pt-BR`,{weekday:`short`,day:`numeric`,month:`short`});function u(e){return s.format(e/100)}function d(e){return e%100==0?c.format(e/100):u(e)}function f(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}var p=new Map;function m(e){try{return window.localStorage.getItem(e)}catch{return p.has(e)?p.get(e):null}}function h(e,t){try{window.localStorage.setItem(e,t)}catch{p.set(e,String(t))}}var g=`nexa.cart.v1`,_=`nexa.checkout.v1`,v=`nexa.curadoria.v1`;function y(){return{email:``,firstName:``,lastName:``,phone:``,letterOptIn:!0,address1:``,address2:``,city:`Ribeirão Preto`,state:`SP`,zip:``,shippingMethod:`standard`,billingSame:!0,billAddress1:``,billAddress2:``,billCity:``,billState:`SP`,billZip:``}}var b={cart:{lines:[],promo:null},checkout:y(),lastOrder:null,activeCategoryTab:`sofas`,activeQuoteIndex:0,activeVenn:null,l2VariantKey:`boucle-marfim`,pdp:{id:null,variantKey:null,qty:1,crop:`full`,accordion:`details`,notifyOpen:!1,notifyEmail:``,notifySent:!1},checkoutUi:{summaryOpenMobile:!1,placing:!1,accountSaved:!1},quickAddVariantProductId:null,openFilterDropdown:null,scrollTargetAfterRender:null,drawerOpen:!1,mobileNavOpen:!1,filterSheetOpen:!1,zoomOpen:!1,zoomState:{scale:2,x:0,y:0},lastFocusEl:null};function x(){let t=m(g);if(t)try{let n=JSON.parse(t);n&&Array.isArray(n.lines)&&(b.cart.lines=n.lines.filter(e=>{let t=T(e.id),n=t&&E(t,e.key);return t&&n&&n.stock>0&&Number(e.qty)>=1}).map(e=>{let t=T(e.id),n=E(t,e.key);return{id:t.id,key:n.key,qty:Math.min(Number(e.qty),Math.min(n.stock,10))}})),b.cart.promo=n&&typeof n.promo==`string`&&e.promoCodes[n.promo.toUpperCase()]?n.promo.toUpperCase():null}catch{}}function S(){h(g,JSON.stringify({lines:b.cart.lines,promo:b.cart.promo}))}function C(){let e=m(_);if(e)try{let t=JSON.parse(e);t&&typeof t==`object`&&(b.checkout={...y(),...t})}catch{}}function w(){h(_,JSON.stringify({...b.checkout}))}function T(t){return e.products.find(e=>e.id===t)||null}function E(e,t){return e&&(e.variants.find(e=>e.key===t)||e.variants[0])||null}function ee(e){return e.variants.some(e=>e.stock>0)}function te(e){let t=e.variants.filter(e=>e.stock>0).map(e=>e.stock);return t.length?Math.min(...t):0}function ne(e){let t=new Set,n=[];for(let r of e.variants)r.tone&&!t.has(r.tone)&&(t.add(r.tone),n.push(r.tone));return n}function re(e){return new Set(e.variants.map(e=>e.price)).size>1}function ie(t){return e.tones.find(e=>e.id===t)||null}function D(t){return e.categories.find(e=>e.id===t)||null}function ae(e,t=null){let n=t?` (${t.label})`:``,r=e&&e.discountPct?` com ${e.discountPct}% OFF`:``,i=e?`Olá! Gostaria de consultar com as assessoras da Nexa Interiores o valor e a disponibilidade de ${e.name}${n}${r}.`:`Olá! Gostaria de falar com as assessoras da Nexa Interiores.`;return`https://wa.me/5516997908686?text=${encodeURIComponent(i)}`}function oe(t){let n=e.products.filter(e=>e.category===t).sort((e,t)=>e.featured-t.featured),r=n.filter(e=>!e.priceOnRequest),i=r.length?Math.min(...r.map(e=>e.price)):null,a=n.reduce((e,t)=>Math.max(e,t.discountPct||0),0);return{items:n,count:n.length,minPrice:i,maxDiscount:a}}function se(t){return t.computed===`discount >= 20`?e.products.filter(e=>(e.discountPct||0)>=20).length:e.products.filter(e=>e.moods.includes(t.id)).length}function ce(){let t=e.products.length,n=new Set;e.products.forEach(e=>{e.image&&n.add(e.image),(e.gallery||[]).forEach(e=>n.add(e))});let r=n.size,i=e.categories.length,a=e.googleReviews||{},o=a.totalReviews||0,s=a.averageRating?Number(a.averageRating).toFixed(1):``;return{pieceCount:t,pieceLabel:String(t),photoCount:r,photoLabel:String(r),categoryCount:i,categoryLabel:String(i),totalReviews:o,totalReviewsLabel:o.toLocaleString(`pt-BR`),meanRating:s,meanRatingLabel:s?s.replace(`.`,`,`):`—`}}function le(e,t){let n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),r=t;for(;r>0;){n.setDate(n.getDate()+1);let e=n.getDay();e!==0&&e!==6&&--r}return n}function ue(e){return l.format(le(new Date,e))}function O(){return b.cart.lines.reduce((e,t)=>e+t.qty,0)}function k(t=`standard`,n=!0){let r=0,i=[];for(let e of b.cart.lines){let t=T(e.id),n=E(t,e.key);if(!t||!n)continue;let a=n.price*e.qty;r+=a,i.push({line:e,product:t,variant:n,lineTotal:a})}let a=b.cart.promo&&e.promoCodes[b.cart.promo]?b.cart.promo:null,o=a?e.promoCodes[a]:null,s=o?Math.round(r*o.value/100):0,c=r-s,l=0,u=e.shippingMethods.find(e=>e.id===t)||e.shippingMethods[0];i.length>0&&n&&(l=u.freeOverThreshold&&c>=e.freeShippingThreshold?0:u.price);let d=Math.round(c*e.taxRate),f=c+l+d,p=Math.max(0,e.freeShippingThreshold-c),m=Math.min(c/e.freeShippingThreshold,1);return{expanded:i,subtotal:r,promoCode:a,promoObj:o,discount:s,net:c,shipping:l,shippingMethod:u,tax:d,total:f,remainingForFree:p,freeProgress:m}}function A(){let e=window.location.hash||`#/`,[t,n=``]=(e.startsWith(`#`)?e.slice(1):e).split(`?`);return{path:t||`/`,params:new URLSearchParams(n)}}function j(e){return{cats:(e.get(`cat`)||``).split(`,`).filter(Boolean),moods:(e.get(`mood`)||``).split(`,`).filter(Boolean),prices:(e.get(`price`)||``).split(`,`).filter(Boolean),tones:(e.get(`tone`)||``).split(`,`).filter(Boolean),sale:e.get(`sale`)===`1`,stock:e.get(`stock`)===`1`,sort:e.get(`sort`)||`featured`,q:e.get(`q`)||``}}function de(e){let t=new URLSearchParams;e.cats.length&&t.set(`cat`,e.cats.join(`,`)),e.moods.length&&t.set(`mood`,e.moods.join(`,`)),e.prices.length&&t.set(`price`,e.prices.join(`,`)),e.tones.length&&t.set(`tone`,e.tones.join(`,`)),e.sale&&t.set(`sale`,`1`),e.stock&&t.set(`stock`,`1`),e.sort&&e.sort!==`featured`&&t.set(`sort`,e.sort),e.q.trim()&&t.set(`q`,e.q.trim());let n=t.toString();return n?`#/shop?${n}`:`#/shop`}function M(t,n,r=null){if(r!==`cat`&&n.cats.length&&!n.cats.includes(t.category)||r!==`mood`&&n.moods.length&&!n.moods.some(e=>e===`off-20`?(t.discountPct||0)>=20:t.moods.includes(e))||r!==`price`&&n.prices.length&&!n.prices.some(n=>{if(n===`com-valor`)return!t.priceOnRequest;if(n===`sob-consulta`)return!!t.priceOnRequest;if(n===`off-20`)return(t.discountPct||0)>=20;let r=e.priceBands.find(e=>e.id===n);return r&&typeof r.min==`number`&&!t.priceOnRequest&&t.price>=r.min&&t.price<=r.max}))return!1;if(r!==`tone`&&n.tones.length){let e=ne(t);if(!n.tones.some(t=>e.includes(t)))return!1}if(r!==`sale`&&n.sale&&!(t.compareAt!==null||(t.discountPct||0)>=20)||r!==`stock`&&n.stock&&!ee(t))return!1;if(n.q.trim()){let e=n.q.trim().toLowerCase();if(!`${t.name} ${t.description}`.toLowerCase().includes(e))return!1}return!0}function fe(e,t){let n=e.slice();switch(t){case`price-asc`:return n.sort((e,t)=>Number(!!e.priceOnRequest)-Number(!!t.priceOnRequest)||e.price-t.price||e.featured-t.featured);case`price-desc`:return n.sort((e,t)=>Number(!!e.priceOnRequest)-Number(!!t.priceOnRequest)||t.price-e.price||e.featured-t.featured);case`newest`:return n.sort((e,t)=>Number(t.isNew)-Number(e.isNew)||(t.discountPct||0)-(e.discountPct||0)||e.featured-t.featured);case`rating`:return n.sort((e,t)=>(t.discountPct||0)-(e.discountPct||0)||(t.rating||0)-(e.rating||0)||(t.reviews||0)-(e.reviews||0));default:return n.sort((e,t)=>e.featured-t.featured)}}var N=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,pe=/^\d{5}-?\d{3}$/;function me(e){if(e.length<13||e.length>19)return!1;let t=0,n=!1;for(let r=e.length-1;r>=0;r--){let i=parseInt(e[r],10);n&&(i*=2,i>9&&(i-=9)),t+=i,n=!n}return t%10==0}function he(e){return/^3[47]/.test(e)?`Amex`:/^4/.test(e)?`Visa`:/^(5[1-5]|2[2-7])/.test(e)?`Mastercard`:``}function ge(e){let t=/^3[47]/.test(e),n=t?15:16,r=e.slice(0,n);return t?[r.slice(0,4),r.slice(4,10),r.slice(10,15)].filter(Boolean).join(` `):r.replace(/(\d{4})(?=\d)/g,`$1 `)}function P(e,t,n={}){let r=String(t||``).trim();switch(e){case`email`:return N.test(r)?``:`Informe um e-mail válido, como nome@exemplo.com.br.`;case`firstName`:return r.length>0?``:`Informe seu nome.`;case`lastName`:return r.length>0?``:`Informe seu sobrenome.`;case`phone`:{if(!r)return``;let e=r.replace(/\D/g,``);return e.length>=10&&e.length<=11?``:`Use DDD + número, como (16) 99790-8686.`}case`address1`:case`billAddress1`:return r.length>0?``:`Informe o endereço completo.`;case`city`:case`billCity`:return r.length>0?``:`Informe a cidade.`;case`state`:case`billState`:return r.length>0?``:`Selecione o estado.`;case`zip`:case`billZip`:return pe.test(r)?``:`CEP inválido. Use 8 dígitos, como 14021-614.`;case`ccName`:return r.length>0?``:`Informe o nome impresso no cartão.`;case`ccNumber`:return me(r.replace(/\D/g,``))?``:`Número de cartão inválido. Confira os dígitos.`;case`ccExp`:{let e=r.match(/^(\d{2})\s*\/\s*(\d{2})$/);if(!e)return`Use MM / AA, como 08 / 28.`;let t=parseInt(e[1],10),n=2e3+parseInt(e[2],10);if(t<1||t>12)return`Use MM / AA, como 08 / 28.`;let i=new Date;return n<i.getFullYear()||n===i.getFullYear()&&t<i.getMonth()+1?`Este cartão está vencido. Verifique a validade.`:``}case`ccCvc`:{let e=r.replace(/\D/g,``);return n.brand===`Amex`?e.length===4?``:`Informe os 4 dígitos na frente do cartão.`:e.length===3?``:`Informe os 3 dígitos no verso do cartão.`}default:return``}}function _e(){let e=b.checkout;return!P(`email`,e.email)&&!P(`firstName`,e.firstName)&&!P(`lastName`,e.lastName)&&!P(`phone`,e.phone)}function ve(){let e=b.checkout;return!P(`address1`,e.address1)&&!P(`city`,e.city)&&!P(`state`,e.state)&&!P(`zip`,e.zip)}function F(e,t=``){let n=`aria-hidden="true" focusable="false"${t?` class="${t}"`:``}`;switch(e){case`bag`:return`<svg ${n} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 5.5h11l-.9 8.2a1 1 0 0 1-1 .8H4.4a1 1 0 0 1-1-.8L2.5 5.5z"/><path d="M5.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5"/></svg>`;case`close`:return`<svg ${n} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>`;case`plus`:return`<svg ${n} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>`;case`minus`:return`<svg ${n} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2.5 7h9"/></svg>`;case`check`:return`<svg ${n} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-6.5"/></svg>`;case`chevron-left`:return`<svg ${n} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5L5.5 8 10 12.5"/></svg>`;case`chevron-right`:return`<svg ${n} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8 6 12.5"/></svg>`;case`error`:return`<svg ${n} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1" y="1" width="12" height="12" rx="2"/><path d="M7 4v3.5" stroke-linecap="round"/><rect x="6.4" y="9.4" width="1.2" height="1.2" fill="currentColor" stroke="none"/></svg>`;case`truck`:return`<svg ${n} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 3.5h8v7h-8z"/><path d="M9.5 6h3l2 2.2v2.3h-5"/><circle cx="4.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/></svg>`;case`globe`:return`<svg ${n} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="7" cy="7" r="5.5"/><ellipse cx="7" cy="7" rx="2.5" ry="5.5"/><path d="M1.8 7h10.4"/></svg>`;case`mail`:return`<svg ${n} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"><rect x="1.5" y="3" width="11" height="8" rx="1.2"/><path d="M2 3.8L7 7.6l5-3.8"/></svg>`;case`pin`:return`<svg ${n} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"><path d="M7 12.5s4-3.7 4-6.7a4 4 0 1 0-8 0c0 3 4 6.7 4 6.7z"/><circle cx="7" cy="5.8" r="1.3"/></svg>`;case`clock`:return`<svg ${n} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><circle cx="7" cy="7" r="5.5"/><path d="M7 4v3.2l2.2 1.3"/></svg>`;case`star`:return`<svg ${n} width="12" height="12" viewBox="0 0 12 12" fill="#6A7F4B"><path d="M6 1l1.45 3 3.3.45-2.4 2.3.58 3.25L6 8.45 3.07 10l.58-3.25-2.4-2.3 3.3-.45z"/></svg>`;case`spinner`:return`<svg ${n} class="spin-ring" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6" stroke-opacity=".25"/><path d="M8 2a6 6 0 0 1 6 6" stroke-linecap="round"/></svg>`;case`empty-rings`:return`<svg ${n} class="empty-rings-svg" width="96" height="96" viewBox="0 0 96 96" fill="none" stroke="#1B2A1F" stroke-opacity=".3" stroke-width="1"><circle cx="48" cy="48" r="40"/><circle cx="48" cy="48" r="30"/><circle cx="48" cy="48" r="20"/></svg>`;case`promise-payment`:return`<svg ${n} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="14" height="10" rx="1.5"/><circle cx="9" cy="9" r="2"/><path d="M5 7h.01M13 11h.01"/></svg>`;case`promise-return`:return`<svg ${n} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7.5h6.5a3.5 3.5 0 1 1 0 7H6"/><path d="M7 5L4.5 7.5 7 10"/></svg>`;case`promise-dispatch`:return`<svg ${n} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 5.5L9 2.5l6.5 3v7L9 15.5l-6.5-3v-7z"/><path d="M2.5 5.5L9 8.5l6.5-3"/><path d="M9 8.5v7"/></svg>`;case`promise-studio`:return`<svg ${n} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 5.5l2 2-5.5 5.5a2 2 0 0 1-2.8 0l-2.7-2.7a2 2 0 0 1 0-2.8L6 5"/><path d="M7.5 4.5l3 3-2 2-3-3z"/><path d="M10.5 11.5l1.5 1.5"/></svg>`;case`whatsapp`:return`<svg ${n} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;default:return``}}function I(e=`header`,t=!1){let n=e===`footer`||e===`plate`,r=`logo ${e===`footer`?`logo--footer`:e===`plate`?`logo--plate`:`logo--header`}`,i=`<img src="${n?`./assets/aistudio/nexa_logo_paper.png`:`./assets/aistudio/nexa_logo_gold.png`}" alt="${t?`Nexa Interiores`:``}" class="logo-img" width="398" height="183" referrerpolicy="no-referrer" decoding="async">`;return t?`<a href="#/" class="${r}" aria-label="Nexa Interiores, início">${i}</a>`:`<span class="${r}" aria-hidden="true">${i}</span>`}function ye(e){let t=Math.max(0,Math.min(100,e/5*100)),n=`stars-clip-${String(e).replace(`.`,``)}-${Math.random().toString(36).slice(2,6)}`,r=[0,16,32,48,64].map(e=>`<path transform="translate(${e},0)" d="M7 1.2l1.7 3.5 3.8.54-2.75 2.66.66 3.78L7 9.9 3.59 11.68l.66-3.78L1.5 5.24l3.8-.54z"/>`).join(``);return`<svg class="stars-svg" width="80" height="14" viewBox="0 0 80 14" role="img" aria-label="Nota ${e.toFixed(1).replace(`.`,`,`)} de 5" focusable="false"><defs><clipPath id="${n}"><rect x="0" y="0" width="${t/100*80}" height="14"/></clipPath></defs><g fill="none" stroke="#747D71" stroke-width="1" stroke-linejoin="round">${r}</g><g fill="#6A7F4B" clip-path="url(#${n})">${r}</g></svg>`}function L(e,{eager:t=!1,altText:n=e.alt,extraStyle:r=``,compactFallback:i=!1,srcOverride:a=null}={}){let o=t?`loading="eager" fetchpriority="high"`:`loading="lazy"`,s=e.imgPos?`object-position:${e.imgPos};`:``,c=e.imgFit===`contain`?`object-fit:contain;background:${e.imgBg||`#ffffff`};padding:12px;`:`object-fit:cover;`;return`<img src="${f(a||e.image)}" alt="${f(n)}" width="800" height="1000" referrerpolicy="no-referrer" ${o} decoding="async" style="aspect-ratio:4/5;${c}${s}${r}" data-fallback-name="${f(e.name)}"${i?` data-fallback-compact="1"`:``}>`}function be(e){if(!e||e.dataset.fallbackApplied===`1`)return;e.dataset.fallbackApplied=`1`,e.style.display=`none`;let t=e.parentElement;if(!t||t.querySelector(`.img-fallback`))return;let n=document.createElement(`div`),r=e.dataset.fallbackCompact===`1`;n.className=r?`img-fallback img-fallback--compact`:`img-fallback`,n.setAttribute(`aria-hidden`,`true`),n.textContent=r?(e.dataset.fallbackName||``).slice(0,1):e.dataset.fallbackName||``,t.appendChild(n)}function R(e,{eager:t=!1}={}){let n=D(e.category),r=ee(e),i=te(e),a=re(e),o=ne(e),s=e.variants.length>1,c=e.variants[0],l=b.quickAddVariantProductId===e.id,p=!!e.priceOnRequest,m=e.discountPct||0,h=[];m>0&&h.push(`<span class="pill pill--discount">${m}% OFF</span>`),e.isNew&&h.push(`<span class="pill pill--lichen">Novidade</span>`),r?!p&&i>0&&i<=3&&h.push(`<span class="pill pill--paper">Últimas ${i}</span>`):h.push(`<span class="pill pill--forest">Sob encomenda</span>`);let g=p?`<span class="t-price p-card-consult-price">Valor sob consulta</span>${m>0?`<span class="p-card-off-note">${m}% OFF com assessoras</span>`:``}`:e.compareAt===null?`<span class="t-price">${a?`A partir de ${d(e.price)}`:u(e.price)}</span>`:`<span class="t-price p-card-price-sale">${u(e.price)}</span><span class="p-card-price-compare">${u(e.compareAt)}</span>`,_=``;if(o.length){let t=o.slice(0,4),n=o.length-t.length;_=`
      <div class="swatch-row">
        <span class="sr-only">${e.variants.length} opções de ${f(e.axis.toLowerCase())}</span>
        ${t.map(e=>{let t=ie(e);return`<span class="swatch-dot" aria-hidden="true" style="background:${t?t.hex:`#C8D3B3`}"></span>`}).join(``)}
        ${n>0?`<span class="t-micro" aria-hidden="true">+${n}</span>`:``}
      </div>`}let v=!p&&l&&s?`
    <div class="variant-sheet" role="dialog" aria-label="Escolher ${f(e.axis.toLowerCase())} para ${f(e.name)}" data-variant-sheet="${e.id}">
      <div class="variant-sheet-head">
        <span class="t-label">Escolher ${f(e.axis.toLowerCase())}</span>
        <button type="button" class="icon-btn" style="width:28px;height:28px;min-width:28px;min-height:28px;border:0" data-action="close-variant-sheet" aria-label="Fechar opções">${F(`close`)}</button>
      </div>
      <div class="variant-sheet-chips">
        ${e.variants.map(t=>{let n=t.tone?ie(t.tone):null;return`<button type="button" class="variant-mini-chip" data-action="pick-quick-variant" data-product-id="${e.id}" data-variant-key="${t.key}" ${t.stock===0?`disabled`:``}>
            ${n?`<span class="swatch-dot" aria-hidden="true" style="background:${n.hex}"></span>`:``}
            <span>${f(t.label)}</span>
          </button>`}).join(``)}
      </div>
    </div>`:``,y=p?``:`
    <button
      type="button"
      class="quick-add-btn"
      data-action="quick-add"
      data-product-id="${e.id}"
      aria-label="${r?`Adicionar ${f(e.name)} à seleção`:`${f(e.name)} sob encomenda`}"
      ${r?``:`disabled`}
      ${!s&&c?`data-variant-key="${c.key}"`:``}
    >${F(`plus`)}</button>`,x=p?`
    <a href="${f(ae(e))}" target="_blank" rel="noopener noreferrer" class="btn-wa-card" aria-label="Consultar valor de ${f(e.name)} no WhatsApp">
      ${F(`whatsapp`)}
      <span>Consultar no WhatsApp</span>
    </a>`:``;return`
    <article class="p-card" data-stagger>
      <div class="p-card-media">
        ${L(e,{eager:t})}
        <div class="p-card-badges">${h.join(``)}</div>
        ${y}
        ${v}
      </div>
      <div class="p-card-body">
        <h3 class="t-card-title p-card-title">
          <a href="#/product/${e.id}">${f(e.name)}</a>
        </h3>
        <div class="p-card-meta t-micro">
          <span>${f(n?n.name:e.category)}</span>
          ${e.rating?`<span class="p-card-rating">${F(`star`)}<span>${e.rating.toFixed(1).replace(`.`,`,`)}</span></span>`:``}
        </div>
        <div class="p-card-price-row">${g}</div>
        ${_}
        ${x}
      </div>
    </article>`}function xe(e){let t=document.getElementById(`site-header`);if(!t)return;if(e.path.startsWith(`/checkout`)){t.innerHTML=`
      <div class="header-inner">
        ${I(`header`,!0)}
        <div class="checkout-header-meta">
          <span class="t-micro" style="color:rgba(238,240,227,.75)">Pedido seguro</span>
          <a href="#/cart" class="checkout-back-link">Voltar à seleção</a>
        </div>
      </div>`;return}let n=e.path===`/shop`?e.params.get(`cat`)||`all`:``;if(e.path.startsWith(`/product/`)){let t=T(e.path.slice(9));t&&(n=t.category)}let r=e.path===`/shop`&&!e.params.get(`cat`),i=e.path===`/about`,a=O();t.innerHTML=`
    <div class="header-inner">
      ${I(`header`,!0)}
      <nav class="header-nav" aria-label="Navegação principal">
        ${[{label:`Acervo`,href:`#/shop`,key:`all`},{label:`Sofás`,href:`#/shop?cat=sofas`,key:`sofas`},{label:`Poltronas`,href:`#/shop?cat=poltronas`,key:`poltronas`},{label:`Jantar`,href:`#/shop?cat=jantar`,key:`jantar`},{label:`Curadoria`,href:`#/about`,key:`about`}].map(e=>{let t=e.key===`all`&&r||e.key===`about`&&i||e.key!==`all`&&e.key!==`about`&&n===e.key;return`<a href="${e.href}"${t?` aria-current="page"`:``}>${e.label}</a>`}).join(``)}
      </nav>
      <div class="header-actions">
        <button type="button" class="menu-btn" data-action="open-mobile-nav" aria-expanded="${b.mobileNavOpen}" aria-controls="mobile-nav">Menu</button>
        <button type="button" class="bag-btn" id="header-bag-btn" data-action="open-drawer" aria-expanded="${b.drawerOpen}" aria-controls="drawer" aria-label="Seleção, ${a} ${a===1?`peça`:`peças`}">
          <span>Seleção</span>
          <span class="bag-badge" id="header-bag-count">${a}</span>
        </button>
      </div>
    </div>`}function z(){let t=e.brand.googleMapsUrl||`https://www.google.com/maps/search/?api=1&query=Nexa+Interiores+Avenida+Norma+Val%C3%A9rio+Corr%C3%AAa+316+Ribeir%C3%A3o+Preto+SP`;return`
    <footer class="panel surface-forest surface-dark span-12 site-footer nexa-footer reveal-panel">
      <div class="nf-showroom">
        <div class="nf-info">
          <span class="t-micro nf-eyebrow">Showroom · Jardim Botânico</span>
          <h2 class="t-display-2 nf-title">Visite nosso showroom</h2>
          <p class="t-body-sm nf-lead">Experimente tecidos, acabamentos e proporções de perto com nossa curadoria de interiores 100% gratuita.</p>

          <div class="nf-details">
            <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="nf-detail-item">
              <span class="nf-detail-icon" aria-hidden="true">${F(`whatsapp`)}</span>
              <div>
                <span class="nf-detail-label">WhatsApp Curadoria</span>
                <span class="nf-detail-value">${f(e.brand.phone)}</span>
              </div>
            </a>
            <a href="mailto:${f(e.brand.email)}" class="nf-detail-item">
              <span class="nf-detail-icon" aria-hidden="true">${F(`mail`)}</span>
              <div>
                <span class="nf-detail-label">E-mail</span>
                <span class="nf-detail-value">${f(e.brand.email)}</span>
              </div>
            </a>
            <a href="${f(t)}" target="_blank" rel="noopener noreferrer" class="nf-detail-item">
              <span class="nf-detail-icon" aria-hidden="true">${F(`pin`)}</span>
              <div>
                <span class="nf-detail-label">Endereço</span>
                <span class="nf-detail-value">Av. Norma Valério Corrêa, 316<br>Jardim Botânico · Ribeirão Preto, SP</span>
              </div>
            </a>
            <div class="nf-detail-item">
              <span class="nf-detail-icon" aria-hidden="true">${F(`clock`)}</span>
              <div>
                <span class="nf-detail-label">Horário de atendimento</span>
                <span class="nf-detail-value">Seg a Sex, 09h às 19h<br>Sáb, 09h às 13h</span>
              </div>
            </div>
          </div>

          <div class="nf-ctas">
            <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary-dark">
              ${F(`whatsapp`)}
              <span>Agendar visita</span>
            </a>
            <a href="${f(t)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">
              Como chegar no Maps →
            </a>
          </div>
        </div>

        <a href="${f(t)}" target="_blank" rel="noopener noreferrer" class="nf-photo-card" aria-label="Ver fachada do showroom da Nexa Interiores no Google Maps">
          <img src="./assets/nexa/faxada.webp" alt="Fachada do showroom Nexa Interiores no Jardim Botânico em Ribeirão Preto" loading="lazy">
          <div class="nf-photo-overlay">
            <span class="nf-photo-pill">${F(`pin`)} Av. Norma Valério Corrêa, 316 · Ribeirão Preto</span>
          </div>
        </a>
      </div>

      <div class="nf-nav-bar">
        <div class="nf-brand-col">
          ${I(`header`,!0)}
          <p class="t-body-sm nf-honesty">${f(e.brand.honesty)}</p>
        </div>
        <div class="nf-link-cols">
          <div>
            <div class="t-micro nf-col-head">Acervo</div>
            <ul class="nf-col-list">
              <li><a href="#/shop">Todas as peças</a></li>
              <li><a href="#/shop?cat=sofas">Sofás</a></li>
              <li><a href="#/shop?cat=poltronas">Poltronas</a></li>
              <li><a href="#/shop?cat=jantar">Salas de Jantar</a></li>
            </ul>
          </div>
          <div>
            <div class="t-micro nf-col-head">Atendimento</div>
            <ul class="nf-col-list">
              <li><a href="#/about">Curadoria gratuita</a></li>
              <li><button type="button" data-action="footer-shipping-toast">Entrega &amp; montagem</button></li>
              <li><button type="button" data-action="care-toast">Cuidados &amp; conservação</button></li>
              <li><a href="${f(e.brand.instagramUrl)}" target="_blank" rel="noopener noreferrer">@nexainteriores</a></li>
            </ul>
          </div>
          <div>
            <div class="t-micro nf-col-head">Institucional</div>
            <ul class="nf-col-list">
              <li><button type="button" data-action="legal-toast">Privacidade (LGPD)</button></li>
              <li><button type="button" data-action="legal-toast">Termos de uso</button></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="nf-bottom">
        <span class="t-micro">© Nexa Interiores · Mobiliário de Alto Padrão</span>
        <span class="t-micro">Ribeirão Preto, SP · Jardim Botânico · ${f(e.brand.site)}</span>
      </div>
    </footer>`}function Se(t){let n=D(t)||e.categories[0],r=oe(n.id),i=r.items[0],a=r.items.slice(0,3),o=Math.max(0,r.count-3);return`
    <div class="event-card-head">
      <span class="event-card-name">${f(n.name)}</span>
      <div class="event-card-pills">
        <span class="pill pill--sage">${r.count} ${r.count===1?`peça`:`peças`}</span>
        ${r.maxDiscount>0?`<span class="pill pill--discount">até ${r.maxDiscount}% OFF</span>`:``}
        ${r.minPrice===null?`<span class="pill pill--sage">Sob consulta</span>`:`<span class="pill pill--sage">a partir de ${d(r.minPrice)}</span>`}
      </div>
    </div>
    <div class="event-media">
      ${i?L(i,{altText:``}):``}
    </div>
    <h3 class="event-card-title">${f(n.line)}</h3>
    <div class="event-card-foot">
      <div class="avatar-row" aria-hidden="true">
        ${a.map(e=>`<span class="avatar-thumb">${L(e,{altText:``,compactFallback:!0})}</span>`).join(``)}
        ${o>0?`<span class="pill pill--sage avatar-more">+${o}</span>`:``}
      </div>
      <a href="#/shop?cat=${n.id}" class="text-link">Ver ${n.name.toLowerCase()} →</a>
    </div>`}function Ce(){let t=T(`poltrona-terracota`)||e.products[0];E(t,b.l2VariantKey)||t.variants[0];let n=e.products.slice().sort((e,t)=>e.featured-t.featured).slice(0,4),r=ce(),i=e.googleReviews||{items:[],profileUrl:e.brand.googleMapsUrl},a=i.items&&i.items.length?i.items:e.testimonials,o=a[b.activeQuoteIndex]||a[0]||null;m(v);let s=e.copy.heroMast,c=e.heroPhoto;return`
    <div class="panel-grid">
      <!-- L1 Hero -->
      <section class="panel surface-canopy has-grain span-12 l1-hero reveal-panel">
        <div class="l1-mast is-pending" data-mast>
          <h1 class="l1-mast-title" tabindex="-1">
            <span class="l1-mast-line">${f(s[0])}</span> <span class="l1-mast-line">${f(s[1])}</span>
          </h1>
          <div class="l1-photo-frame">
            <img class="l1-photo" src="${f(c.src)}"
                 width="${c.width}" height="${c.height}" alt="${f(c.alt)}"
                 referrerpolicy="no-referrer"
                 loading="eager" fetchpriority="high" decoding="async"
                 data-fallback-name="">
          </div>
        </div>
        <div class="l1-split">
          <p class="t-hero-statement l1-statement"><span>${f(`Mobiliário exclusivo`)}</span> <span>${f(`direto das feiras para sua casa.`)}</span></p>
          <div class="l1-aside">
            <p class="t-body l1-body">${f(e.copy.heroBody)}</p>
            <div class="l1-ctas">
              <a href="#/shop" class="btn btn-primary-dark">${f(e.copy.heroPrimary)}</a>
              <a href="#/about" class="btn btn-outline-dark">${f(e.copy.heroGhost)}</a>
            </div>
          </div>
        </div>
      </section>

      <!-- L2 Vídeo curto / Instagram Reel em destaque -->
      <section class="panel surface-paper span-4 l2-panel reveal-panel" aria-labelledby="l2-heading">
        <h2 id="l2-heading" class="sr-only">Vídeo curto do showroom no Instagram</h2>
        ${(()=>{let t=e.featuredReel||{},n=(t.instagramReelUrl||``).match(/instagram\.com\/(?:reel|p)\/([^/?#]+)/i),r=n?`https://www.instagram.com/reel/${n[1]}/embed/`:``;return`
            <div class="l2-reel-card">
              <div class="l2-reel-head">
                <span class="t-micro" style="color:var(--ink-muted)">${f(t.eyebrow||`Instagram · @nexainteriores`)}</span>
                <a href="${f(t.instagramUrl||e.brand.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="l2-reel-pill">Reels</a>
              </div>
              <div class="l2-reel-frame">
                ${t.mp4Url?`
                  <video autoplay muted loop playsinline controls poster="${f(t.poster||``)}">
                    <source src="${f(t.mp4Url)}" type="video/mp4">
                  </video>
                `:r?`
                  <iframe src="${f(r)}" title="${f(t.title||`Reel Nexa Interiores`)}" loading="lazy" allowtransparency="true" frameborder="0" scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"></iframe>
                `:`
                  <a href="${f(t.instagramUrl||e.brand.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="l2-reel-placeholder" aria-label="Assistir vídeos no Instagram @nexainteriores">
                    <img src="${f(t.poster||`./assets/nexa/poltronas/p5.webp`)}" alt="${f(t.title||`Showroom Nexa Interiores`)}" loading="lazy">
                    <span class="l2-reel-play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M8 5.14v14l11-7-11-7z"/></svg>
                    </span>
                    <span class="l2-reel-handle">@nexainteriores</span>
                  </a>
                `}
              </div>
              <div class="l2-reel-info">
                <h3 class="t-card-title">${f(t.title||`Showroom Nexa em movimento`)}</h3>
                <p class="t-body-sm" style="color:var(--ink-muted);margin:0">${f(t.caption||``)}</p>
                <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full" style="margin-top:6px">
                  ${F(`whatsapp`)}
                  <span>Consultar no WhatsApp</span>
                </a>
              </div>
            </div>
          `})()}
      </section>

      <div class="panel-stack span-8">
        <!-- L3 Ambientes -->
        <section class="panel surface-canopy has-grain l3-moods reveal-panel">
          <h2 class="t-h3">${f(e.copy.moodTitle)}</h2>
          <p class="t-body-sm l3-sub">${f(e.copy.moodSub)}</p>
          <div class="mood-cloud">
            ${e.moods.map((e,t)=>{let n=se(e);return`<a href="${e.id===`off-20`?`#/shop?price=off-20`:`#/shop?mood=${e.id}`}" class="mood-chip" data-stagger style="transition-delay:${Math.min(t,7)*60}ms"><span>${f(e.label)}</span><span class="mood-chip-count">${n}</span></a>`}).join(``)}
          </div>
        </section>

        <!-- L4 Brand note -->
        <section class="panel surface-paper l4-note reveal-panel" id="studio" aria-labelledby="l4-heading">
          <h2 id="l4-heading" class="sr-only">Sobre a Nexa Interiores</h2>
          <div class="l4-top">
            ${I(`plate`,!1)}
            <p class="t-body-sm l4-justified">${f(e.copy.noteParagraph)}</p>
          </div>
          <div class="l4-facts">
            <div>
              <span class="t-stat l4-fact-val">100%</span>
              <span class="t-label l4-fact-label">Curadoria gratuita</span>
            </div>
            <div>
              <span class="t-stat l4-fact-val">Milão · RP</span>
              <span class="t-label l4-fact-label">Das feiras ao Jardim Botânico</span>
            </div>
          </div>
        </section>
      </div>

      <!-- L5 Categories ledger index -->
      <section class="panel surface-mist has-grain span-6 l5-categories reveal-panel" aria-labelledby="l5-heading">
        <h2 id="l5-heading" class="sr-only">Categorias do acervo</h2>
        <div class="tab-stack" data-tab-group="l5">
          ${e.categories.map((e,t)=>{let n=e.id===b.activeCategoryTab,r=String(t+1).padStart(2,`0`);return`<button type="button" class="stack-tab" data-action="l5-tab" data-cat-id="${e.id}" aria-expanded="${n}" aria-controls="l5-event-card">
              <span class="ledger-key" style="--key-color:${e.tab}" aria-hidden="true"></span>
              <span class="t-micro ledger-num">${r}</span>
              <span class="ledger-title">${f(e.name)}</span>
              <span class="stack-tab-plus">${F(`plus`)}</span>
            </button>${n?`<div class="event-card" id="l5-event-card" role="region" aria-label="Categoria selecionada">${Se(b.activeCategoryTab)}</div>`:``}`}).join(``)}
        </div>
      </section>

      <!-- L7 Showroom numbers -->
      <section class="panel surface-forest surface-dark span-6 l7-stats reveal-panel" id="l7-panel">
        <h2 class="t-h3">${f(e.copy.statsTitle)}</h2>
        <div class="stat-list">
          <div class="ledger-row" data-stagger>
            <span class="ledger-label">Peças nesta edição:</span>
            <span class="ledger-leader" aria-hidden="true"></span>
            <span class="t-stat ledger-val" aria-label="${r.pieceLabel}"><span class="count-num" aria-hidden="true" data-count-type="int" data-target="${r.pieceCount}">${r.pieceLabel}</span></span>
          </div>
          <div class="ledger-row" data-stagger style="transition-delay:60ms">
            <span class="ledger-label">Honorários de curadoria:</span>
            <span class="ledger-leader" aria-hidden="true"></span>
            <span class="t-stat ledger-val" aria-label="R$ 0"><span class="count-num" aria-hidden="true" data-count-type="brl0" data-target="0">R$ 0</span></span>
          </div>
          <div class="ledger-row" data-stagger style="transition-delay:120ms">
            <span class="ledger-label">Fotos reais no acervo:</span>
            <span class="ledger-leader" aria-hidden="true"></span>
            <span class="t-stat ledger-val" aria-label="${r.photoLabel}"><span class="count-num" aria-hidden="true" data-count-type="int" data-target="${r.photoCount}">${r.photoLabel}</span></span>
          </div>
          <div class="ledger-row" data-stagger style="transition-delay:180ms">
            <span class="ledger-label">Categorias do showroom:</span>
            <span class="ledger-leader" aria-hidden="true"></span>
            <span class="t-stat ledger-val" aria-label="${r.categoryLabel}"><span class="count-num" aria-hidden="true" data-count-type="int" data-target="${r.categoryCount}">${r.categoryLabel}</span></span>
          </div>
        </div>
        <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="text-link text-link--dark t-micro">${f(e.copy.statsFooter)}</a>
      </section>

      <!-- L8 Showroom em Movimento (Vídeos) -->
      ${e.videos&&e.videos.length?`
      <section class="panel surface-forest surface-dark span-12 l8-videos reveal-panel" id="videos" aria-labelledby="l8-heading">
        <div class="section-head">
          <div>
            <span class="t-micro" style="color:var(--gold);display:block;margin-bottom:6px">${f(e.copy.videosEyebrow)}</span>
            <h2 id="l8-heading" class="t-display-2">${f(e.copy.videosTitle)}</h2>
          </div>
          <a href="${f(e.brand.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="text-link text-link--dark">Ver mais no Instagram →</a>
        </div>
        <p class="t-body section-sub" style="color:rgba(238,240,227,.76)">${f(e.copy.videosSub)}</p>
        <div class="video-grid">
          ${e.videos.map(e=>{let t=e.videoUrl&&/youtube\.com|youtu\.be|vimeo\.com/i.test(e.videoUrl),n=e.videoUrl&&!t;return`
              <article class="video-card" data-stagger>
                <div class="video-media">
                  ${t?`
                    <iframe src="${f(e.videoUrl)}" title="${f(e.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                  `:n?`
                    <video controls playsinline preload="metadata" poster="${f(e.poster)}">
                      <source src="${f(e.videoUrl)}" type="video/mp4">
                    </video>
                  `:`
                    <img src="${f(e.poster)}" alt="${f(e.title)}" loading="lazy">
                    <span class="video-badge">${f(e.tag)}</span>
                  `}
                </div>
                <div class="video-body">
                  <h3 class="t-card-title">${f(e.title)}</h3>
                  <p class="t-body-sm">${f(e.description)}</p>
                  ${e.videoUrl?``:`<a href="${f(e.ctaUrl)}" target="_blank" rel="noopener noreferrer" class="text-link text-link--dark t-micro">${f(e.ctaLabel)} →</a>`}
                </div>
              </article>
            `}).join(``)}
        </div>
      </section>`:``}

      <!-- L6 Bestsellers (4 flagship pieces, 1 per category) -->
      <section class="panel surface-paper span-12 reveal-panel">
        <div class="section-head">
          <h2 class="t-display-2">${f(e.copy.bestsellersTitle)}</h2>
          <a href="#/shop" class="text-link">Ver todo o acervo (${e.products.length}) →</a>
        </div>
        <p class="t-body section-sub">${f(e.copy.bestsellersSub)}</p>
        <div class="product-grid">
          ${n.map(e=>R(e)).join(``)}
        </div>
      </section>

      <!-- L10a Material essentials Venn -->
      <section class="panel surface-canopy has-grain span-4 l10a-venn reveal-panel">
        <h2 class="t-h3">${f(e.copy.vennTitle)}</h2>
        <svg class="venn-svg" viewBox="0 0 360 300" role="group" aria-label="Diagrama de materiais essenciais">
          <g class="venn-group" role="button" tabindex="0" data-action="venn-pick" data-venn="madeira" aria-pressed="${b.activeVenn===`madeira`}" aria-label="Madeira">
            <circle class="venn-circle" cx="130" cy="120" r="92"/>
            <text x="106" y="108" text-anchor="middle" fill="#EEF0E3" font-family="Fraunces, Georgia, serif" font-size="17" font-weight="400">Madeira</text>
          </g>
          <g class="venn-group" role="button" tabindex="0" data-action="venn-pick" data-venn="marmore" aria-pressed="${b.activeVenn===`marmore`}" aria-label="Mármore">
            <circle class="venn-circle" cx="230" cy="120" r="92"/>
            <text x="254" y="108" text-anchor="middle" fill="#EEF0E3" font-family="Fraunces, Georgia, serif" font-size="17" font-weight="400">Mármore</text>
          </g>
          <g class="venn-group" role="button" tabindex="0" data-action="venn-pick" data-venn="tecidos" aria-pressed="${b.activeVenn===`tecidos`}" aria-label="Tecidos">
            <circle class="venn-circle" cx="180" cy="205" r="92"/>
            <text x="180" y="242" text-anchor="middle" fill="#EEF0E3" font-family="Fraunces, Georgia, serif" font-size="17" font-weight="400">Tecidos</text>
          </g>
          <text x="180" y="152" text-anchor="middle" fill="#EEF0E3" font-family="Hanken Grotesk, sans-serif" font-size="11" font-weight="500" pointer-events="none">Nexa</text>
        </svg>
        <p class="t-body-sm venn-caption" id="venn-caption" aria-live="polite">${f(b.activeVenn?e.copy.vennCaptions[b.activeVenn]:e.copy.vennDefault)}</p>
      </section>

      <!-- L9 Avaliações no Google -->
      <section class="panel surface-paper span-4 l9-quote reveal-panel" aria-labelledby="l9-heading">
        <h2 id="l9-heading" class="sr-only">Avaliações reais no Google</h2>
        ${o?`
        <div class="quote-grid">
          <div class="quote-stage" id="l9-quote-stage" aria-live="polite">
            <p class="t-quote quote-text">${f(o.quote)}</p>
            <div class="quote-attr">
              <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                <rect x="0.5" y="0.5" width="31" height="31" rx="2" fill="#C8D3B3" stroke="#1B2A1F" stroke-width="1"/>
                <text x="16" y="20" text-anchor="middle" fill="#1B2A1F" font-family="Hanken Grotesk, sans-serif" font-size="12" font-weight="600">${f(o.initials)}</text>
              </svg>
              <div>
                <div class="quote-name">${f(o.name)}</div>
                <div class="quote-role">${f(o.role)}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="panel-footer-row">
          <div class="quote-controls" id="quote-controls">
            <button type="button" class="icon-btn" data-action="quote-prev" aria-label="Avaliação anterior">${F(`chevron-left`)}</button>
            <button type="button" class="icon-btn" data-action="quote-next" aria-label="Próxima avaliação">${F(`chevron-right`)}</button>
            <span class="t-micro" id="quote-counter" style="color:var(--ink-muted);margin-left:6px">${b.activeQuoteIndex+1} / ${a.length}</span>
          </div>
          <a href="${f(i.profileUrl)}" target="_blank" rel="noopener noreferrer" class="text-link t-micro">Ver no Google →</a>
        </div>
        `:`
        <div class="google-reviews-card">
          <span class="google-reviews-badge">
            <svg class="google-g-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A12 12 0 0 0 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.1z"/>
              <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.59 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.1C6.23 6.87 8.88 4.76 12 4.76z"/>
            </svg>
            <span>Google · Ribeirão Preto</span>
          </span>
          <h3 class="t-h3">${f(i.headline)}</h3>
          ${i.averageRating?`
            <div class="google-reviews-score-box" aria-label="Nota ${Number(i.averageRating).toFixed(1).replace(`.`,`,`)} de 5 com ${i.totalReviews} avaliações no Google">
              <span class="google-score-num">${Number(i.averageRating).toFixed(1).replace(`.`,`,`)}</span>
              <div class="google-score-meta">
                <div class="google-stars" aria-hidden="true">
                  ${Array.from({length:5},()=>`<svg viewBox="0 0 20 20" width="16" height="16"><path fill="#C99B2E" d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.8L10 14.77l-5.2 2.75.99-5.8-4.21-4.1 5.82-.85L10 1.5z"/></svg>`).join(``)}
                </div>
                <span class="google-score-count">${i.totalReviews} avaliações no Google</span>
              </div>
            </div>
          `:``}
          <p class="t-body-sm" style="color:var(--ink-muted)">${f(i.subtitle)}</p>
          <div class="google-reviews-actions">
            <a href="${f(i.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              Ver avaliações no Google →
            </a>
          </div>
        </div>
        `}
      </section>

      <!-- L10b Curadoria & Contato -->
      <section class="panel surface-understory has-grain span-4 l10b-letter reveal-panel" id="letter">
        <div class="l10b-inner">
          <h2 class="t-display-2">${f(e.copy.letterTitle)}</h2>
          <p class="t-body-sm l10b-body">${f(e.copy.letterBody)}</p>
          <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary-dark" style="margin-top:8px">
            ${F(`whatsapp`)}
            <span>Solicitar curadoria</span>
          </a>
        </div>
      </section>

      ${z()}
    </div>`}function we(t,n=`desk`){let r=e.categories.map(n=>{let r=t.cats.includes(n.id),i=e.products.filter(e=>e.category===n.id&&M(e,t,`cat`)).length;return`<button type="button" class="f-chip" data-action="filter-cat" data-val="${n.id}" aria-pressed="${r}" ${!r&&i===0?`disabled`:``}>
      ${r?F(`check`):``}<span>${f(n.name)}</span><span class="f-chip-count">${i}</span>
    </button>`}).join(``),i=e.priceBands.map(n=>{let r=t.prices.includes(n.id),i=e.products.filter(e=>e.price>=n.min&&e.price<=n.max&&M(e,t,`price`)).length;return`<button type="button" class="f-chip" data-action="filter-multi" data-group="price" data-val="${n.id}" aria-pressed="${r}" ${!r&&i===0?`disabled`:``}>
      ${r?F(`check`):``}<span>${f(n.label)}</span><span class="f-chip-count">${i}</span>
    </button>`}).join(``),a=e.tones.map(n=>{let r=t.tones.includes(n.id),i=e.products.filter(e=>ne(e).includes(n.id)&&M(e,t,`tone`)).length;return`<button type="button" class="f-chip" data-action="filter-multi" data-group="tone" data-val="${n.id}" aria-pressed="${r}" ${!r&&i===0?`disabled`:``}>
      ${r?F(`check`):`<span class="swatch-dot" aria-hidden="true" style="background:${n.hex}"></span>`}<span>${f(n.label)}</span><span class="f-chip-count">${i}</span>
    </button>`}).join(``),o=e.moods.filter(e=>e.id!==`off-20`).map(n=>{let r=t.moods.includes(n.id),i=e.products.filter(e=>e.moods.includes(n.id)&&M(e,t,`mood`)).length;return`<button type="button" class="f-chip" data-action="filter-multi" data-group="mood" data-val="${n.id}" aria-pressed="${r}" ${!r&&i===0?`disabled`:``}>
      ${r?F(`check`):``}<span>${f(n.label)}</span><span class="f-chip-count">${i}</span>
    </button>`}).join(``),s=e.products.filter(e=>e.compareAt!==null&&M(e,t,`sale`)).length,c=e.products.filter(e=>ee(e)&&M(e,t,`stock`)).length;return`
    <div class="filter-group" role="group" aria-label="Categoria (${n})">
      <span class="t-micro filter-group-label">Categoria</span>
      ${r}
    </div>
    <div class="filter-group" role="group" aria-label="Faixa de valor (${n})">
      <span class="t-micro filter-group-label">Valor</span>
      ${i}
    </div>
    <div class="filter-group" role="group" aria-label="Acabamento (${n})">
      <span class="t-micro filter-group-label">Acabamento</span>
      ${a}
    </div>
    <div class="filter-group" role="group" aria-label="Ambiente (${n})">
      <span class="t-micro filter-group-label">Ambiente</span>
      ${o}
    </div>
    <div class="filter-group" role="group" aria-label="Disponibilidade (${n})">
      <button type="button" class="f-chip" data-action="filter-toggle" data-key="sale" aria-pressed="${t.sale}" ${!t.sale&&s===0?`disabled`:``}>
        ${t.sale?F(`check`):``}<span>Condição showroom</span><span class="f-chip-count">${s}</span>
      </button>
      <button type="button" class="f-chip" data-action="filter-toggle" data-key="stock" aria-pressed="${t.stock}" ${!t.stock&&c===0?`disabled`:``}>
        ${t.stock?F(`check`):``}<span>Pronta entrega</span><span class="f-chip-count">${c}</span>
      </button>
    </div>`}function Te(t){return[{id:`cat`,label:`Categoria`,selectedCount:t.cats.length,options:e.categories.map(n=>({val:n.id,label:n.name,selected:t.cats.includes(n.id),count:e.products.filter(e=>e.category===n.id&&M(e,t,`cat`)).length,action:`filter-cat`}))},{id:`price`,label:`Valor`,selectedCount:t.prices.length,options:e.priceBands.map(n=>({val:n.id,label:n.label,selected:t.prices.includes(n.id),count:e.products.filter(e=>e.price>=n.min&&e.price<=n.max&&M(e,t,`price`)).length,action:`filter-multi`}))},{id:`tone`,label:`Acabamento`,selectedCount:t.tones.length,options:e.tones.map(n=>({val:n.id,label:n.label,hex:n.hex,selected:t.tones.includes(n.id),count:e.products.filter(e=>ne(e).includes(n.id)&&M(e,t,`tone`)).length,action:`filter-multi`}))},{id:`mood`,label:`Ambiente`,selectedCount:t.moods.length,options:e.moods.filter(e=>e.id!==`off-20`).map(n=>({val:n.id,label:n.label,selected:t.moods.includes(n.id),count:e.products.filter(e=>e.moods.includes(n.id)&&M(e,t,`mood`)).length,action:`filter-multi`}))}].map(e=>{let t=b.openFilterDropdown===e.id;return`
      <div class="filter-dd" data-filter-dd="${e.id}">
        <button
          type="button"
          class="filter-dd-btn${e.selectedCount?` has-active`:``}"
          data-action="toggle-filter-dd"
          data-dd-group="${e.id}"
          aria-expanded="${t}"
          aria-haspopup="true"
          aria-controls="dd-menu-${e.id}"
        >
          <span>${f(e.label)}</span>
          ${e.selectedCount?`<span class="filter-dd-count">${e.selectedCount}</span>`:``}
          <span class="filter-dd-chevron"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg></span>
        </button>
        <div class="filter-dd-menu" id="dd-menu-${e.id}" role="group" aria-label="Opções de ${f(e.label)}"${t?``:` hidden`}>
          <div class="filter-dd-list">
            ${e.options.map(t=>`
              <button
                type="button"
                class="filter-dd-opt"
                data-action="${t.action}"
                data-group="${e.id}"
                data-val="${f(t.val)}"
                aria-pressed="${t.selected}"
                ${!t.selected&&t.count===0?`disabled`:``}
              >
                <span class="filter-dd-box" aria-hidden="true">${t.selected?`<svg width="10" height="10" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 7.5l3 3 6-6.5"/></svg>`:``}</span>
                ${t.hex?`<span class="swatch-dot" aria-hidden="true" style="background:${t.hex}"></span>`:``}
                <span class="filter-dd-opt-label">${f(t.label)}</span>
                <span class="filter-dd-opt-count">${t.count}</span>
              </button>
            `).join(``)}
          </div>
          ${e.selectedCount?`
            <div class="filter-dd-foot">
              <button type="button" class="filter-dd-clear" data-action="clear-dd-group" data-dd-group="${e.id}">Limpar ${f(e.label.toLowerCase())}</button>
            </div>`:``}
        </div>
      </div>`}).join(``)}function Ee(t){let n=[];for(let e of t.cats){let t=D(e);t&&n.push({group:`cat`,val:t.id,label:t.name})}for(let r of t.prices){let t=e.priceBands.find(e=>e.id===r);t&&n.push({group:`price`,val:t.id,label:t.label})}for(let e of t.tones){let t=ie(e);t&&n.push({group:`tone`,val:t.id,label:t.label})}for(let r of t.moods){let t=e.moods.find(e=>e.id===r);t&&n.push({group:`mood`,val:t.id,label:t.label})}return t.sale&&n.push({group:`sale`,val:`1`,label:`Condição showroom`}),t.stock&&n.push({group:`stock`,val:`1`,label:`Pronta entrega`}),t.q.trim()&&n.push({group:`q`,val:t.q.trim(),label:`“${t.q.trim()}”`}),n}function De(t){if(t.cats.length===1){let e=D(t.cats[0]);if(e)return e.name}else if(t.cats.length>1&&t.cats.length<e.categories.length){let e=t.cats.map(e=>D(e)?.name).filter(Boolean);if(e.length)return e.join(` & `)}else if(t.moods.length===1&&!t.cats.length){let n=e.moods.find(e=>e.id===t.moods[0]);if(n)return n.label}else if(t.prices.length===1&&!t.cats.length&&!t.moods.length){let n=e.priceBands.find(e=>e.id===t.prices[0]);if(n)return n.label}return`Acervo Nexa`}function Oe(t){let n=j(t),r=fe(e.products.filter(e=>M(e,n)),n.sort),i=Ee(n),a=i.length,o=De(n),s=i.length?`
    <div class="active-filters-row" id="shop-active-row">
      <span class="t-micro" style="color:var(--ink-muted)">Filtros:</span>
      ${i.map(e=>`
        <button type="button" class="active-chip" data-action="remove-active-filter" data-group="${e.group}" data-val="${f(e.val)}" aria-label="Remover filtro ${f(e.label)}">
          <span>${f(e.label)}</span>
          <span aria-hidden="true">×</span>
        </button>
      `).join(``)}
      <button type="button" class="text-link" data-action="clear-all-filters">Limpar tudo</button>
    </div>`:``,c=r.length?`
    <div class="product-grid product-grid--shop">
      ${r.map((e,t)=>R(e,{eager:t===0})).join(``)}
    </div>`:`
    <div class="empty-state">
      ${F(`empty-rings`)}
      <span class="t-h3" style="font-size:1.35rem">Nenhuma peça corresponde a essa combinação.</span>
      <p class="t-body" style="color:var(--ink-muted)">Remova um filtro ou explore todo o acervo — também realizamos encomendas sob medida na nossa curadoria gratuita.</p>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px">
        <button type="button" class="btn btn-primary" data-action="clear-all-filters">Limpar filtros</button>
        ${i.map(e=>`
          <button type="button" class="active-chip" data-action="remove-active-filter" data-group="${e.group}" data-val="${f(e.val)}" aria-label="Remover filtro ${f(e.label)}">
            <span>${f(e.label)}</span><span aria-hidden="true">×</span>
          </button>
        `).join(``)}
      </div>
    </div>`;return`
    <div class="panel-grid">
      <section class="panel surface-canopy has-grain span-12 shop-header reveal-panel">
        <nav class="breadcrumb t-micro" id="shop-breadcrumb" aria-label="Navegação estrutural">
          ${n.cats.length===1&&D(n.cats[0])?`<a href="#/">Início</a><span aria-hidden="true">/</span><a href="#/shop">Acervo</a><span aria-hidden="true">/</span><span>${f(D(n.cats[0]).name)}</span>`:`<a href="#/">Início</a><span aria-hidden="true">/</span><span>Acervo</span>`}
        </nav>
        <div class="shop-header-row">
          <h1 class="t-display-2" id="shop-heading" tabindex="-1">${f(o)}</h1>
          <span class="t-body-sm" id="shop-count" aria-live="polite">Exibindo ${r.length} de ${e.products.length}</span>
        </div>
      </section>

      <section class="panel surface-paper span-12 shop-toolbar" aria-label="Filtros e ordenação do acervo">
        <div class="toolbar-row-a">
          <div class="search-wrap">
            <label for="shop-search" class="sr-only">Buscar peças no acervo</label>
            <input id="shop-search" type="search" class="search-input" placeholder="Buscar no acervo Nexa" value="${f(n.q)}">
            ${n.q?`<button type="button" class="search-clear" data-action="clear-search" aria-label="Limpar busca">${F(`close`)}</button>`:``}
          </div>
          <div class="filter-dropdowns" id="shop-filter-dropdowns">
            ${Te(n)}
          </div>
          <div class="toolbar-right">
            <button type="button" class="btn btn-outline mobile-filter-trigger" data-action="open-filter-sheet">
              <span>Filtros${a?` (${a})`:``}</span>
            </button>
            <div class="sort-wrap">
              <label for="shop-sort" class="t-micro" style="color:var(--ink-muted)">Ordenar</label>
              <select id="shop-sort" class="sort-select">
                <option value="featured"${n.sort===`featured`?` selected`:``}>Curadoria</option>
                <option value="price-asc"${n.sort===`price-asc`?` selected`:``}>Menor valor</option>
                <option value="price-desc"${n.sort===`price-desc`?` selected`:``}>Maior valor</option>
                <option value="newest"${n.sort===`newest`?` selected`:``}>Novidades</option>
                <option value="rating"${n.sort===`rating`?` selected`:``}>Melhor avaliados</option>
              </select>
            </div>
          </div>
        </div>
        ${s}
      </section>

      <section class="panel surface-paper span-12">
        <div class="shop-grid-stage" id="shop-grid-stage">
          ${c}
        </div>
      </section>

      <section class="panel surface-paper span-12 shop-promises reveal-panel" aria-label="Compromissos Nexa Interiores">
        <div class="shop-promises-grid">
          ${e.shopPromises.map(e=>`
            <div class="shop-promise-item">
              <span class="shop-promise-icon" aria-hidden="true">${F(e.icon)}</span>
              <h2 class="shop-promise-title">${f(e.title)}</h2>
              <p class="shop-promise-copy">${f(e.body)}</p>
            </div>
          `).join(``)}
        </div>
      </section>

      ${z()}
    </div>`}function ke(){return`
    <div class="panel-grid">
      <section class="panel surface-canopy has-grain span-12 shop-header reveal-panel">
        <nav class="breadcrumb t-micro" aria-label="Navegação estrutural">
          <a href="#/">Início</a><span aria-hidden="true">/</span><span>Curadoria &amp; Showroom</span>
        </nav>
        <div class="shop-header-row">
          <h1 id="about-heading" class="t-display-2" tabindex="-1">Curadoria gratuita &amp; showroom</h1>
          <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary-dark">Agendar via WhatsApp</a>
        </div>
      </section>

      <section class="panel surface-paper span-12 about-panel reveal-panel" aria-label="Pilares da Nexa Interiores">
        <div class="about-team-grid">
          ${e.founders.map(e=>`
            <article class="about-member">
              <div class="about-photo-wrap">
                <img class="about-photo" src="${f(e.image)}" alt="${f(e.alt)}" width="900" height="1200" referrerpolicy="no-referrer" decoding="async">
              </div>
              <div class="about-bio-grid">
                <div>
                  <h2 class="about-name">${f(e.name)}</h2>
                  <span class="t-micro about-role">${f(e.role)}</span>
                </div>
                <p class="about-story">${f(e.story)}</p>
              </div>
            </article>
          `).join(``)}
        </div>
      </section>

      <section class="panel surface-paper span-12 reveal-panel" aria-label="Princípios Nexa Interiores">
        <div class="about-pillars-grid">
          ${e.aboutPillars.map(e=>`
            <div class="about-pillar-col">
              <span class="about-pillar-num">${f(e.num)}</span>
              <p class="about-pillar-copy">${f(e.text)}</p>
              <div class="about-pillar-media">
                <img src="${f(e.image)}" alt="${f(e.alt)}" width="600" height="600" referrerpolicy="no-referrer" loading="lazy" decoding="async">
              </div>
            </div>
          `).join(``)}
        </div>
      </section>

      ${z()}
    </div>`}function Ae(t,n){return n===`details`?`<ul class="detail-list">${t.details.map(e=>`<li>${f(e)}</li>`).join(``)}</ul>`:n===`care`?`<p class="t-body-sm" style="margin-bottom:8px">${f(t.care||t.details[2]||``)}</p><p class="t-body-sm" style="color:var(--ink-muted)">Trabalhamos com matérias-primas naturais de procedência rastreada; variações sutis de veios e texturas reforçam a autenticidade de cada peça.</p>`:`<p class="t-body-sm">Entrega e montagem especializada gratuita acima de R$ 15.000 em Ribeirão Preto e região · Transporte dedicado para todo o Brasil · Curadoria de medidas e acabamentos 100% gratuita via <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--fern)">WhatsApp (16) 99790-8686</a>.</p>`}function je(t){let n=T(t);if(!n)return Re(`Essa peça não está mais no showroom atual.`,`Voltar ao acervo`,`#/shop`);b.pdp.id!==n.id&&(b.pdp={id:n.id,variantKey:(n.variants.find(e=>e.stock>0)||n.variants[0]).key,qty:1,crop:`full`,accordion:`details`,notifyOpen:!1,notifyEmail:``,notifySent:!1});let r=D(n.category),i=E(n,b.pdp.variantKey),a=n.photoShowsAll?null:E(n,n.photoVariant),o=a&&i.key!==a.key,s=i.stock>0?Math.min(i.stock,10):1;b.pdp.qty=Math.min(b.pdp.qty,s);let c=n.gallery&&n.gallery.length>=3?n.gallery:[n.image,n.image,n.image],l={full:{src:c[0],style:``},detail:{src:c[1],style:``},texture:{src:c[2],style:``}},d=l[b.pdp.crop]||l.full,p=!!n.priceOnRequest,m=n.discountPct||0,h=ae(n,i),g=[];m>0&&g.push(`<span class="pill pill--discount">${m}% OFF</span>`),n.isNew&&g.push(`<span class="pill pill--lichen">Novidade</span>`),!p&&i.stock>0&&i.stock<=3?g.push(`<span class="pill pill--paper">Últimas ${i.stock} unidades</span>`):i.stock===0&&g.push(`<span class="pill pill--forest">Sob encomenda</span>`);let _=i.price*b.pdp.qty,v=m>0&&!p?Math.round(i.price/(1-m/100)):n.compareAt,y=p?`<div class="pdp-consult-price-wrap">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
          <span class="t-price t-price-pdp" id="pdp-unit-price">Valor sob consulta</span>
          ${m>0?`<span class="pill pill--discount pill--discount-lg">${m}% OFF</span>`:``}
        </div>
        <p class="t-body-sm" style="color:var(--ink-muted)">Condição especial exclusiva diretamente com nossas assessoras via WhatsApp.</p>
      </div>`:v?`<div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap">
          <span class="t-price t-price-pdp" id="pdp-unit-price" style="color:var(--bark)">${u(i.price)}</span>
          <span class="p-card-price-compare" style="font-size:1.125rem">${u(v)}</span>
          ${m>0?`<span class="pill pill--discount">${m}% OFF</span>`:``}
        </div>`:`<div class="t-price t-price-pdp" id="pdp-unit-price">${u(i.price)}</div>`,x=ue(8),S=e.products.filter(e=>e.id!==n.id&&e.moods.some(e=>n.moods.includes(e))).sort((e,t)=>e.featured-t.featured);if(S.length<4){for(let t of e.products.slice().sort((e,t)=>e.featured-t.featured))if(t.id!==n.id&&!S.includes(t)&&(S.push(t),S.length===4))break}let C=S.slice(0,4);return`
    <div class="panel-grid">
      <section class="panel surface-paper span-12">
        <div class="pdp-grid">
          <div class="pdp-gallery">
            <button type="button" class="pdp-main-btn" data-action="open-zoom" aria-label="Ampliar imagem de ${f(n.name)}">
              <div class="img-well pdp-main-well">
                ${L(n,{eager:!0,srcOverride:d.src,extraStyle:d.style})}
              </div>
            </button>
            <div class="pdp-thumbs" role="group" aria-label="Fotos no showroom">
              ${[{id:`full`,label:`Foto 1`,src:c[0]},{id:`detail`,label:`Foto 2`,src:c[1]},{id:`texture`,label:`Foto 3`,src:c[2]}].map(e=>`
                <button type="button" class="pdp-thumb" data-action="pdp-crop" data-crop="${e.id}" aria-pressed="${b.pdp.crop===e.id}" aria-label="${e.label} de ${f(n.name)}">
                  ${L(n,{altText:``,srcOverride:e.src,compactFallback:!0})}
                </button>
              `).join(``)}
            </div>
            ${o?`<div class="t-micro" style="color:var(--ink-muted)">Foto ilustra: ${f(a.label)}</div>`:``}
          </div>

          <div class="pdp-buybox">
            <nav class="breadcrumb t-micro" aria-label="Navegação estrutural" style="color:var(--ink-muted)">
              <a href="#/">Início</a><span aria-hidden="true">/</span>
              <a href="#/shop">Acervo</a><span aria-hidden="true">/</span>
              <a href="#/shop?cat=${n.category}">${f(r?r.name:n.category)}</a>
            </nav>

            ${g.length?`<div style="display:flex;gap:6px;flex-wrap:wrap">${g.join(``)}</div>`:``}

            <h1 class="pdp-title" tabindex="-1">${f(n.name)}</h1>

            ${n.rating?`
            <div class="rating-row">
              ${ye(n.rating)}
              <span class="t-micro">${n.rating.toFixed(1).replace(`.`,`,`)}</span>
              <span class="t-micro" style="color:var(--ink-muted)">(${n.reviews} projetos)</span>
            </div>`:``}

            ${y}

            <p class="t-body">${f(n.description)}</p>

            <fieldset class="variant-fieldset">
              <legend class="t-label variant-legend" id="pdp-variant-legend">${f(n.axis)}: ${f(i.label)}</legend>
              <div class="variant-radios">
                ${n.variants.map(e=>{let t=e.tone?ie(e.tone):null,r=`var-${n.id}-${e.key}`,a=`tip-${n.id}-${e.key}`,o=e.stock===0;return`
                    <div class="variant-radio-wrap">
                      <input
                        type="radio"
                        class="variant-radio-input"
                        name="pdp-variant"
                        id="${r}"
                        value="${e.key}"
                        ${e.key===i.key?`checked`:``}
                        ${o?`aria-disabled="true" aria-describedby="${a}"`:``}
                      >
                      <label class="variant-radio-label" for="${r}">
                        ${t?`<span class="swatch-dot swatch-dot--lg" aria-hidden="true" style="background:${t.hex}"></span>`:``}
                        <span>${f(e.label)}</span>
                      </label>
                      ${o?`<span class="tooltip-bubble" role="tooltip" id="${a}">Disponível sob encomenda personalizada com nossa curadoria.</span>`:``}
                    </div>`}).join(``)}
              </div>
            </fieldset>

            ${p?`
              <div class="pdp-consult-actions" id="pdp-main-buy-row">
                <a href="${f(h)}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-full btn-lg">
                  ${F(`whatsapp`)}
                  <span>Consultar valor com assessoras${m>0?` · ${m}% OFF`:``}</span>
                </a>
                <p class="t-micro" style="color:var(--ink-muted)">Atendimento consultivo imediato · enviamos medidas, acabamentos e condição promocional no WhatsApp.</p>
              </div>
            `:i.stock>0?`
              <div class="buy-actions" id="pdp-main-buy-row">
                <div class="stepper">
                  <button type="button" class="stepper-btn" data-action="pdp-qty-dec" aria-label="Diminuir quantidade" ${b.pdp.qty<=1?`disabled`:``}>${F(`minus`)}</button>
                  <input type="number" class="stepper-input" id="pdp-qty-input" inputmode="numeric" min="1" max="${s}" value="${b.pdp.qty}" aria-label="Quantidade">
                  <button type="button" class="stepper-btn" data-action="pdp-qty-inc" aria-label="Aumentar quantidade" ${b.pdp.qty>=s?`disabled`:``}>${F(`plus`)}</button>
                </div>
                <button type="button" class="btn btn-primary btn-full" id="pdp-add-btn" data-action="pdp-add">
                  Adicionar à seleção · ${u(_)}
                </button>
              </div>
              <a href="${f(h)}" target="_blank" rel="noopener noreferrer" class="text-link" style="align-self:flex-start">Tirar dúvidas com nossas assessoras no WhatsApp →</a>
              ${b.pdp.qty>=s&&i.stock<=10?`<div class="t-micro" style="color:var(--ink-muted)">Apenas ${i.stock} em pronta entrega no showroom</div>`:``}
            `:`
              <div id="pdp-main-buy-row">
                <a href="${f(h)}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-full btn-lg">
                  ${F(`whatsapp`)}
                  <span>Consultar encomenda com assessoras${m>0?` · ${m}% OFF`:``}</span>
                </a>
              </div>
            `}

            <div class="delivery-line t-body-sm">
              ${F(`truck`)}
              <span>Entrega prevista até ${f(x)} · curadoria gratuita inclusa</span>
            </div>

            <div class="tab-stack tab-stack--compact" data-tab-group="pdp">
              ${[{id:`details`,label:`Especificações`,keyColor:`var(--sage-2)`},{id:`care`,label:`Materiais & conservação`,keyColor:`var(--lichen)`},{id:`shipping`,label:`Curadoria & entrega`,keyColor:`var(--bark)`}].map((e,t)=>{let r=b.pdp.accordion===e.id,i=String(t+1).padStart(2,`0`);return`<button type="button" class="stack-tab" data-action="pdp-acc-tab" data-acc-id="${e.id}" aria-expanded="${r}" aria-controls="pdp-acc-card">
                  <span class="ledger-key" style="--key-color:${e.keyColor}" aria-hidden="true"></span>
                  <span class="t-micro ledger-num">${i}</span>
                  <span class="ledger-title">${e.label}</span>
                  <span class="stack-tab-plus">${F(`plus`)}</span>
                </button>${r?`<div class="event-card" id="pdp-acc-card">${Ae(n,b.pdp.accordion)}</div>`:``}`}).join(``)}
            </div>
          </div>
        </div>
      </section>

      <section class="panel surface-paper-2 span-12 reveal-panel">
        <div class="section-head" style="margin-bottom:24px">
          <h2 class="t-display-2">Harmoniza com</h2>
        </div>
        <div class="product-grid">
          ${C.map(e=>R(e)).join(``)}
        </div>
      </section>

      ${z()}
    </div>

    ${p?`
      <div class="sticky-bottom-bar" id="pdp-sticky-bar" aria-hidden="true">
        <div class="sticky-bar-left">
          <div class="sticky-bar-thumb">${L(n,{altText:``,compactFallback:!0})}</div>
          <div style="min-width:0">
            <div class="sticky-bar-title">${f(n.name)}</div>
            <div class="t-micro" style="color:var(--gold)">Sob consulta${m>0?` · ${m}% OFF`:``}</div>
          </div>
        </div>
        <a href="${f(h)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary-dark" style="min-height:44px;padding:0 18px;gap:6px">${F(`whatsapp`)}<span>WhatsApp</span></a>
      </div>
    `:i.stock>0?`
      <div class="sticky-bottom-bar" id="pdp-sticky-bar" aria-hidden="true">
        <div class="sticky-bar-left">
          <div class="sticky-bar-thumb">${L(n,{altText:``,compactFallback:!0})}</div>
          <div style="min-width:0">
            <div class="sticky-bar-title">${f(n.name)}</div>
            <div class="t-micro" style="color:rgba(238,240,227,.8)">${u(i.price)}${m>0?` · ${m}% OFF`:``}</div>
          </div>
        </div>
        <button type="button" class="btn btn-primary-dark" style="min-height:44px;padding:0 20px" data-action="pdp-add">Adicionar</button>
      </div>
    `:``}`}function Me(e,{mode:t=`cart`,showMethod:n=!1,promoError:r=``}={}){let i=t===`checkout-pre`?`Calculado na próxima etapa`:e.shipping===0?`Cortesia`:u(e.shipping),a=e.shippingMethod.name.toLowerCase();return`
    <h2 class="t-h3">Resumo</h2>
    <div class="summary-ledger">
      <div class="ledger-row">
        <span class="ledger-label">Subtotal</span>
        <span class="ledger-leader" aria-hidden="true"></span>
        <span class="summary-ledger-val">${u(e.subtotal)}</span>
      </div>
      ${e.discount>0?`
        <div class="ledger-row">
          <span class="ledger-label">Cortesia (${f(e.promoCode)})</span>
          <span class="ledger-leader" aria-hidden="true"></span>
          <span class="summary-ledger-val" style="color:var(--lichen)">−${u(e.discount)}</span>
        </div>
      `:``}
      <div class="ledger-row">
        <span class="ledger-label">${n?`Entrega (${f(a)})`:`Entrega especializada`}</span>
        <span class="ledger-leader" aria-hidden="true"></span>
        <span class="summary-ledger-val" style="${t===`checkout-pre`?`font-size:0.9375rem;font-family:var(--font-sans)`:``}">${i}</span>
      </div>
      <div class="ledger-row">
        <span class="ledger-label">Curadoria de interiores</span>
        <span class="ledger-leader" aria-hidden="true"></span>
        <span class="summary-ledger-val" style="color:var(--lichen)">Gratuita</span>
      </div>
      <div class="ledger-row ledger-row--total">
        <span class="ledger-label">Total</span>
        <span class="ledger-leader" aria-hidden="true"></span>
        <span class="ledger-val">${u(e.total)}</span>
      </div>
    </div>

    ${e.promoCode?`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <button type="button" class="pill pill--paper-bordered" style="min-height:36px;padding:0 12px" data-action="remove-promo" aria-label="Remover cupom ${f(e.promoCode)}">
          <span>${f(e.promoCode)} · 10% off</span>
          <span aria-hidden="true">×</span>
        </button>
      </div>
    `:`
      <form class="promo-form" data-action="apply-promo" novalidate>
        <label for="promo-input-${t}" class="sr-only">Código de cortesia</label>
        <input id="promo-input-${t}" name="promo" type="text" class="promo-input" placeholder="Cupom (ex: NEXA10)">
        <button type="submit" class="btn btn-outline-dark" style="min-height:48px;padding:0 20px">Aplicar</button>
      </form>
      ${r?`<div class="t-body-sm" style="color:var(--lichen)">${f(r)}</div>`:``}
    `}

    ${t===`cart`?`
      <a href="#/checkout/details" class="btn btn-primary-dark btn-full btn-lg">Avançar pedido · ${u(e.total)}</a>
      <p class="t-micro" style="color:rgba(238,240,227,.8);text-align:center">Atendimento consultivo sem cadastro obrigatório.</p>
    `:``}`}function Ne(t=``){let n=k(`standard`,!0),r=O();if(n.expanded.length===0){let t=e.products.slice().sort((e,t)=>e.featured-t.featured).slice(0,4);return`
      <div class="panel-grid">
        <section class="panel surface-paper span-12">
          <div class="empty-state">
            ${F(`empty-rings`)}
            <span class="t-h3" style="font-size:1.35rem">Sua seleção ainda está vazia.</span>
            <h1 class="t-display-2" tabindex="-1">Sua seleção</h1>
            <p class="t-body" style="color:var(--ink-muted)">Comece pelas peças-assinatura do nosso showroom em Ribeirão Preto.</p>
            <a href="#/shop" class="btn btn-primary">Explorar acervo</a>
          </div>
          <div class="product-grid" style="margin-top:32px">
            ${t.map((e,t)=>R(e,{eager:t===0})).join(``)}
          </div>
        </section>
        ${z()}
      </div>`}let i=n.remainingForFree>0?`Faltam ${u(n.remainingForFree)} para entrega e montagem cortesia em Ribeirão Preto e região.`:`Entrega e montagem especializada cortesia desbloqueada.`;return`
    <div class="panel-grid">
      <section class="panel surface-paper span-8">
        <div class="section-head" style="margin-bottom:16px">
          <h1 class="t-display-2" tabindex="-1">Sua seleção</h1>
          <span class="t-micro" style="color:var(--ink-muted)">${r} ${r===1?`peça`:`peças`}</span>
        </div>

        <div class="cart-lines-list">
          ${n.expanded.map((e,t)=>{let n=Math.min(e.variant.stock,10);return`
              <div class="cart-line-row" data-line-index="${t}">
                <a href="#/product/${e.product.id}" class="cart-line-thumb" aria-label="${f(e.product.name)}">
                  ${L(e.product,{eager:t===0,altText:``})}
                </a>
                <div class="cart-line-info">
                  <a href="#/product/${e.product.id}" class="t-card-title" style="text-decoration:none">${f(e.product.name)}</a>
                  <span class="t-body-sm" style="color:var(--ink-muted)">${f(e.product.axis)}: ${f(e.variant.label)}</span>
                  <span class="t-body-sm" style="color:var(--ink-muted)">${u(e.variant.price)} cada</span>
                  <div style="display:flex;align-items:center;gap:12px;margin-top:6px;flex-wrap:wrap">
                    <div class="stepper">
                      <button type="button" class="stepper-btn" data-action="cart-dec" data-line-index="${t}" aria-label="Diminuir quantidade" ${e.line.qty<=1?`disabled`:``}>${F(`minus`)}</button>
                      <input type="number" class="stepper-input" data-action="cart-qty-input" data-line-index="${t}" inputmode="numeric" min="1" max="${n}" value="${e.line.qty}" aria-label="Quantidade para ${f(e.product.name)}">
                      <button type="button" class="stepper-btn" data-action="cart-inc" data-line-index="${t}" aria-label="Aumentar quantidade" ${e.line.qty>=n?`disabled`:``}>${F(`plus`)}</button>
                    </div>
                    ${e.line.qty>=n&&e.variant.stock<=10?`<span class="t-micro" style="color:var(--ink-muted)">Apenas ${e.variant.stock} em showroom</span>`:``}
                  </div>
                </div>
                <div class="cart-line-actions">
                  <span class="t-price">${u(e.lineTotal)}</span>
                  <button type="button" class="text-link" data-action="cart-remove" data-line-index="${t}">Remover</button>
                </div>
              </div>`}).join(``)}
        </div>

        <div class="shipping-progress">
          <span class="t-body-sm">${i}</span>
          <div class="shipping-track" aria-hidden="true">
            <div class="shipping-fill" style="width:${(n.freeProgress*100).toFixed(1)}%"></div>
          </div>
        </div>

        <div style="margin-top:24px;display:flex;gap:24px;flex-wrap:wrap">
          <a href="#/shop" class="text-link">Continuar explorando</a>
          <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">Revisar medidas com a curadoria →</a>
        </div>
      </section>

      <aside class="panel surface-forest surface-dark span-4 summary-panel" id="cart-summary-panel" aria-label="Resumo do pedido">
        ${Me(n,{mode:`cart`,showMethod:!1,promoError:t})}
      </aside>

      ${z()}
    </div>

    <div class="sticky-bottom-bar is-shown" aria-hidden="false">
      <div class="t-price" style="font-size:1.125rem">Total ${u(n.total)}</div>
      <a href="#/checkout/details" class="btn btn-primary-dark" style="min-height:44px;padding:0 20px">Avançar</a>
    </div>`}function Pe(e){let t=[{idx:1,label:`1 Dados`,short:`Dados`,href:`#/checkout/details`},{idx:2,label:`2 Entrega`,short:`Entrega`,href:`#/checkout/shipping`},{idx:3,label:`3 Pagamento`,short:`Pagamento`,href:`#/checkout/payment`},{idx:4,label:`4 Confirmado`,short:`Confirmado`,href:`#/checkout/confirmation`}],n=t[e-1];return`
    <nav aria-label="Etapas do pedido">
      <ol class="stepper-ol" aria-label="Progresso do pedido">
        ${t.map(t=>t.idx<e&&e<4?`<li><a href="${t.href}" class="stepper-seg stepper-seg--done">${F(`check`)}<span>${t.label}</span></a></li>`:t.idx===e?`<li><span class="stepper-seg stepper-seg--current" aria-current="step">${t.label}</span></li>`:`<li><span class="stepper-seg stepper-seg--upcoming">${t.label}</span></li>`).join(``)}
      </ol>
      <div class="stepper-compact">
        <span class="t-label">Etapa ${e} de 4 · ${n.short}</span>
        <span class="stepper-dots" aria-hidden="true">
          ${t.map(t=>`<span class="stepper-dot ${t.idx<e?`is-done`:t.idx===e?`is-current`:``}"></span>`).join(``)}
        </span>
      </div>
    </nav>`}function B({id:e,name:t,label:n,type:r=`text`,value:i=``,autocomplete:a=``,inputmode:o=``,placeholder:s=``,help:c=``,readonly:l=!1,rightText:u=``,extraAttr:d=``}){return`
    <div class="field" data-field-wrap="${t}">
      <label class="t-label" for="${e}">${f(n)}</label>
      <div class="field-input-wrap">
        <input
          id="${e}"
          name="${t}"
          type="${r}"
          class="field-control"
          value="${f(i)}"
          ${a?`autocomplete="${a}"`:``}
          ${o?`inputmode="${o}"`:``}
          ${s?`placeholder="${f(s)}"`:``}
          ${l?`readonly`:``}
          ${d}
        >
        <span class="field-right-slot" id="slot-${t}">${u?`<span class="t-micro" style="color:var(--ink-muted)">${f(u)}</span>`:``}</span>
      </div>
      ${c?`<span class="field-help">${f(c)}</span>`:``}
      <div id="err-${t}"></div>
    </div>`}function Fe(t){return`<option value="">Selecione o estado</option>`+e.states.map(e=>`<option value="${e.code}"${t===e.code?` selected`:``}>${f(e.name)} (${e.code})</option>`).join(``)}function Ie(e,t){let n=t===1?`checkout-pre`:`checkout`;return`
    <div class="checkout-mobile-summary-toggle span-12">
      <button type="button" class="btn btn-outline btn-full" style="background:var(--forest);color:var(--paper);border-color:var(--forest-line)" data-action="toggle-checkout-summary" aria-expanded="${b.checkoutUi.summaryOpenMobile}">
        ${b.checkoutUi.summaryOpenMobile?`Ocultar`:`Ver`} resumo da seleção · ${u(e.total)}
      </button>
    </div>
    <aside class="panel surface-forest surface-dark span-5 summary-panel checkout-summary-desktop ${b.checkoutUi.summaryOpenMobile?`is-open-mobile`:``}" aria-label="Resumo do pedido">
      <div>
        ${e.expanded.map(e=>`
          <div class="checkout-line-mini">
            <div style="display:flex;align-items:center;gap:12px;min-width:0">
              <div class="checkout-mini-thumb">${L(e.product,{altText:``,compactFallback:!0})}</div>
              <div style="min-width:0">
                <div class="t-body-sm" style="color:var(--paper);font-weight:500">${f(e.product.name)}</div>
                <div class="t-micro" style="color:rgba(238,240,227,.75)">${f(e.variant.label)} · × ${e.line.qty}</div>
              </div>
            </div>
            <span class="t-price" style="font-size:1rem">${u(e.lineTotal)}</span>
          </div>
        `).join(``)}
      </div>
      ${Me(e,{mode:n,showMethod:t>=2})}
    </aside>`}function Le(t){if(t!==`confirmation`&&b.cart.lines.length===0)return window.location.hash=`#/cart`,``;if(t===`shipping`&&!_e())return window.location.hash=`#/checkout/details`,``;if(t===`payment`){if(!_e())return window.location.hash=`#/checkout/details`,``;if(!ve())return window.location.hash=`#/checkout/shipping`,``}if(t===`confirmation`){if(!b.lastOrder)return window.location.hash=`#/`,``;let t=b.lastOrder;return`
      <div class="panel-grid">
        <section class="panel surface-canopy has-grain span-12 confirm-hero">
          <canvas class="confirm-ring-canvas" id="confirm-ring-canvas" width="172" height="172" aria-hidden="true"></canvas>
          <h1 class="t-display-2" tabindex="-1">Obrigado, ${f(t.firstName)}.</h1>
          <p class="t-body" style="max-width:52ch">Pedido ${f(t.orderNumber)} confirmado. Enviamos o resumo para ${f(t.email)} e nossa equipe de curadoria confirmará o agendamento da entrega.</p>
        </section>

        <section class="panel surface-paper span-12">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:32px;align-items:start">
            <div>
              <h2 class="t-h3" style="margin-bottom:16px">Suas peças</h2>
              <div class="cart-lines-list">
                ${t.lines.map((e,t)=>`
                  <div class="cart-line-row" style="grid-template-columns:64px 1fr auto">
                    <div class="drawer-thumb">${L(e.product,{eager:t===0,altText:``,compactFallback:!0})}</div>
                    <div>
                      <div class="t-card-title">${f(e.product.name)}</div>
                      <div class="t-body-sm" style="color:var(--ink-muted)">${f(e.variant.label)} · × ${e.qty}</div>
                    </div>
                    <span class="t-price">${u(e.lineTotal)}</span>
                  </div>
                `).join(``)}
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:20px">
              <div>
                <h2 class="t-h3" style="margin-bottom:12px">Entrega em</h2>
                <p class="t-body-sm">${f(t.firstName)} ${f(t.lastName)}<br>${f(t.address1)}${t.address2?`<br>${f(t.address2)}`:``}<br>${f(t.city)} — ${f(t.state)} · CEP ${f(t.zip)}<br>Brasil</p>
                <p class="t-body-sm" style="margin-top:8px;color:var(--ink-muted)">${f(t.methodName)} · Previsão ${f(t.arrivalDate)}</p>
              </div>

              <div style="border-top:1px solid var(--line);padding-top:16px;display:flex;flex-direction:column;gap:8px">
                <div style="display:flex;justify-content:space-between"><span class="t-body-sm">Subtotal</span><span class="t-price">${u(t.totals.subtotal)}</span></div>
                ${t.totals.discount>0?`<div style="display:flex;justify-content:space-between"><span class="t-body-sm">Cortesia (${f(t.totals.promoCode)})</span><span class="t-price">−${u(t.totals.discount)}</span></div>`:``}
                <div style="display:flex;justify-content:space-between"><span class="t-body-sm">Entrega (${f(t.methodName)})</span><span class="t-price">${t.totals.shipping===0?`Cortesia`:u(t.totals.shipping)}</span></div>
                <div style="display:flex;justify-content:space-between"><span class="t-body-sm">Curadoria de interiores</span><span class="t-price">Gratuita</span></div>
                <div style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:8px"><span class="t-label">Total</span><span class="t-price" style="font-size:1.5rem">${u(t.totals.total)}</span></div>
              </div>

              <div class="notify-box">
                <h3 class="t-card-title">Deseja salvar seus dados para futuros projetos?</h3>
                ${b.checkoutUi.accountSaved?`<p class="t-body-sm" style="color:var(--success)">Cadastro salvo neste dispositivo para suas próximas visitas.</p>`:`
                  <form id="confirm-account-form" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end" novalidate>
                    <div class="field" style="flex:1;min-width:180px">
                      <label for="confirm-pw" class="t-label">Criar senha</label>
                      <input id="confirm-pw" type="password" autocomplete="new-password" class="field-control" style="height:44px" placeholder="Mínimo de 8 caracteres">
                    </div>
                    <button type="submit" class="btn btn-primary" style="min-height:44px">Salvar perfil</button>
                    <div id="confirm-pw-err" style="flex-basis:100%"></div>
                  </form>
                `}
              </div>

              <div style="display:flex;gap:12px;flex-wrap:wrap">
                <a href="#/shop" class="btn btn-outline">Voltar ao acervo</a>
                <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Falar com a curadoria</a>
              </div>
            </div>
          </div>
        </section>
        ${z()}
      </div>`}let n=t===`details`?1:t===`shipping`?2:3,r=n>=2,i=k(b.checkout.shippingMethod,r),a=b.checkout,o=``;return o=t===`details`?`
      <h1 class="t-h3" tabindex="-1" style="margin-bottom:24px">Seus dados</h1>
      <form id="checkout-details-form" class="field-grid" novalidate>
        ${B({id:`co-email`,name:`email`,label:`E-mail`,type:`email`,value:a.email,autocomplete:`email`,placeholder:`camila@escritorio.com.br`,help:`Enviaremos a confirmação e o contato da curadoria para este e-mail.`})}
        <div class="field-pair">
          ${B({id:`co-first`,name:`firstName`,label:`Nome`,value:a.firstName,autocomplete:`given-name`,placeholder:`Camila`})}
          ${B({id:`co-last`,name:`lastName`,label:`Sobrenome`,value:a.lastName,autocomplete:`family-name`,placeholder:`Ferraz`})}
        </div>
        ${B({id:`co-phone`,name:`phone`,label:`WhatsApp / Telefone (opcional, para agendar entrega)`,type:`tel`,value:a.phone,autocomplete:`tel`,inputmode:`tel`,placeholder:`(16) 99790-8686`})}
        <label class="check-row">
          <input type="checkbox" class="check-input" name="letterOptIn" ${a.letterOptIn?`checked`:``}>
          <span class="check-box" aria-hidden="true">${F(`check`)}</span>
          <span class="t-body-sm">Quero incluir a curadoria de interiores gratuita na confirmação do pedido</span>
        </label>
        <div>
          <button type="submit" class="btn btn-primary">Continuar para entrega</button>
        </div>
      </form>`:t===`shipping`?`
      <h1 class="t-h3" tabindex="-1" style="margin-bottom:24px">Entrega &amp; montagem</h1>
      <form id="checkout-shipping-form" class="field-grid" novalidate>
        ${B({id:`co-addr1`,name:`address1`,label:`Endereço e número`,value:a.address1,autocomplete:`address-line1`,placeholder:`Av. Norma Valério Corrêa, 316`})}
        ${B({id:`co-addr2`,name:`address2`,label:`Complemento / Condomínio (opcional)`,value:a.address2,autocomplete:`address-line2`,placeholder:`Jardim Botânico · Casa ou Apto`})}
        <div class="field-triple">
          ${B({id:`co-city`,name:`city`,label:`Cidade`,value:a.city,autocomplete:`address-level2`,placeholder:`Ribeirão Preto`})}
          <div class="field" data-field-wrap="state">
            <label class="t-label" for="co-state">Estado</label>
            <div class="field-input-wrap">
              <select id="co-state" name="state" class="field-control field-control--select" autocomplete="address-level1">
                ${Fe(a.state)}
              </select>
              <span class="field-right-slot" id="slot-state" style="right:36px"></span>
            </div>
            <div id="err-state"></div>
          </div>
          ${B({id:`co-zip`,name:`zip`,label:`CEP`,value:a.zip,autocomplete:`postal-code`,inputmode:`numeric`,placeholder:`14021-614`})}
        </div>
        ${B({id:`co-country`,name:`country`,label:`País`,value:`Brasil`,readonly:!0})}

        <fieldset class="variant-fieldset" style="margin-top:8px">
          <legend class="t-label variant-legend">Modalidade logística</legend>
          <div class="radio-cards">
            ${e.shippingMethods.map(t=>{let n=t.freeOverThreshold&&i.net>=e.freeShippingThreshold,r=t.price===0||n?`Cortesia`:u(t.price),o=ue(t.maxDays);return`
                <label class="radio-card">
                  <input type="radio" name="shippingMethod" value="${t.id}" ${a.shippingMethod===t.id?`checked`:``}>
                  <div>
                    <div style="font-weight:600;font-size:0.9375rem">${f(t.name)}</div>
                    <div class="t-body-sm" style="color:var(--ink-muted)">${f(t.detail)} · Previsão ${f(o)}</div>
                  </div>
                  <span class="t-price">${r}</span>
                </label>`}).join(``)}
          </div>
        </fieldset>

        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px">
          <a href="#/checkout/details" class="btn btn-outline">Voltar</a>
          <button type="submit" class="btn btn-primary">Continuar para pagamento</button>
        </div>
      </form>`:`
      <h1 class="t-h3" tabindex="-1" style="margin-bottom:20px">Pagamento</h1>
      <div class="notice-bar t-body-sm">
        Ambiente de demonstração: nenhuma cobrança real é efetuada. Use 4242 4242 4242 4242, qualquer validade futura e 3 dígitos de segurança.
      </div>
      <form id="checkout-payment-form" class="field-grid" novalidate>
        ${B({id:`co-cc-name`,name:`ccName`,label:`Nome impresso no cartão`,autocomplete:`cc-name`,placeholder:`Camila Ferraz`})}
        ${B({id:`co-cc-number`,name:`ccNumber`,label:`Número do cartão`,autocomplete:`cc-number`,inputmode:`numeric`,placeholder:`4242 4242 4242 4242`})}
        <div class="field-pair">
          ${B({id:`co-cc-exp`,name:`ccExp`,label:`Validade`,autocomplete:`cc-exp`,inputmode:`numeric`,placeholder:`MM / AA`})}
          ${B({id:`co-cc-cvc`,name:`ccCvc`,label:`CVV`,autocomplete:`cc-csc`,inputmode:`numeric`,placeholder:`123`})}
        </div>

        <label class="check-row">
          <input type="checkbox" class="check-input" id="co-bill-same" name="billingSame" ${a.billingSame?`checked`:``}>
          <span class="check-box" aria-hidden="true">${F(`check`)}</span>
          <span class="t-body-sm">Endereço de faturamento igual ao de entrega</span>
        </label>

        <div id="billing-address-fields" class="field-grid" ${a.billingSame?`hidden`:``}>
          ${B({id:`co-b-addr1`,name:`billAddress1`,label:`Endereço de faturamento`,value:a.billAddress1,autocomplete:`billing address-line1`,placeholder:`Av. Norma Valério Corrêa, 316`})}
          ${B({id:`co-b-addr2`,name:`billAddress2`,label:`Complemento (opcional)`,value:a.billAddress2,autocomplete:`billing address-line2`,placeholder:`Sala ou apartamento`})}
          <div class="field-triple">
            ${B({id:`co-b-city`,name:`billCity`,label:`Cidade`,value:a.billCity,autocomplete:`billing address-level2`,placeholder:`Ribeirão Preto`})}
            <div class="field" data-field-wrap="billState">
              <label class="t-label" for="co-b-state">Estado</label>
              <div class="field-input-wrap">
                <select id="co-b-state" name="billState" class="field-control field-control--select" autocomplete="billing address-level1">
                  ${Fe(a.billState)}
                </select>
                <span class="field-right-slot" id="slot-billState" style="right:36px"></span>
              </div>
              <div id="err-billState"></div>
            </div>
            ${B({id:`co-b-zip`,name:`billZip`,label:`CEP`,value:a.billZip,autocomplete:`billing postal-code`,inputmode:`numeric`,placeholder:`14021-614`})}
          </div>
        </div>

        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px">
          <a href="#/checkout/shipping" class="btn btn-outline">Voltar</a>
          <button type="submit" class="btn btn-primary" id="place-order-btn" ${b.checkoutUi.placing?`aria-busy="true" disabled`:``}>
            ${b.checkoutUi.placing?`${F(`spinner`)}<span>Confirmando pedido…</span>`:`Confirmar pedido · ${u(i.total)}`}
          </button>
        </div>
      </form>`,`
    <div class="panel-grid">
      <section class="panel surface-paper span-7">
        ${Pe(n)}
        ${o}
      </section>
      ${Ie(i,n)}
      ${z()}
    </div>`}function Re(e=`Essa página não foi encontrada em nosso showroom.`,t=`Voltar ao início`,n=`#/`){return`
    <div class="panel-grid">
      <section class="panel surface-paper span-12 empty-state">
        ${F(`empty-rings`)}
        <span class="t-h3" style="font-size:1.35rem">Página não encontrada.</span>
        <h1 class="t-display-2" tabindex="-1">404</h1>
        <p class="t-body" style="color:var(--ink-muted)">${f(e)}</p>
        <a href="${n}" class="btn btn-primary">${f(t)}</a>
      </section>
      ${z()}
    </div>`}document.addEventListener(`error`,e=>{let t=e.target;t&&t.tagName===`IMG`&&be(t)},!0);function V(e){let t=document.getElementById(`route-announcer`);t&&(t.textContent=``,requestAnimationFrame(()=>{t.textContent=e}))}function H(e,t=null,n=null){let r=document.getElementById(`toast-region`);if(!r)return;for(;r.children.length>=2;)r.firstElementChild.remove();let i=document.createElement(`div`);i.className=`toast`;let a=document.createElement(`span`);a.textContent=e,i.appendChild(a);let o=null,s=t?6e3:4e3,c=()=>{o&&clearTimeout(o),i.remove()},l=()=>{o&&clearTimeout(o),o=setTimeout(c,s)};if(t&&typeof n==`function`){let e=document.createElement(`button`);e.type=`button`,e.className=`toast-action`,e.textContent=t,e.addEventListener(`click`,()=>{c(),n()}),i.appendChild(e)}i.addEventListener(`mouseenter`,()=>{o&&clearTimeout(o)}),i.addEventListener(`mouseleave`,l),i.addEventListener(`focusin`,()=>{o&&clearTimeout(o)}),i.addEventListener(`focusout`,l),r.appendChild(i),l()}function U(e=!1){let t=O(),n=document.getElementById(`header-bag-btn`),r=document.getElementById(`header-bag-count`);n&&n.setAttribute(`aria-label`,`Seleção, ${t} ${t===1?`peça`:`peças`}`),r&&(r.textContent=String(t),e&&!o()&&(r.classList.remove(`is-bumping`),r.offsetWidth,r.classList.add(`is-bumping`)))}function W(e,t,n=1,{openDrawerOnAdd:r=!1,silent:i=!1}={}){let a=T(e),o=E(a,t);if(!a||!o||o.stock<=0)return!1;let s=Math.min(o.stock,10),c=b.cart.lines.find(e=>e.id===a.id&&e.key===o.key);if(c){if(c.qty>=s)return H(`Apenas ${o.stock} em pronta entrega para ${a.name}, ${o.label}.`),!1;c.qty=Math.min(s,c.qty+n)}else b.cart.lines.push({id:a.id,key:o.key,qty:Math.min(s,Math.max(1,n))});S(),U(!0);let l=O();return V(`${a.name}, ${o.label} adicionado. Seleção com ${l} ${l===1?`peça`:`peças`}.`),r?Ke():i||H(`Adicionado: ${a.name} (${o.label}).`,`Ver seleção`,()=>Ke()),A().path===`/cart`&&Z({preserveFocus:!0}),!0}function ze(e,t){let n=b.cart.lines[e];if(!n)return;let r=T(n.id),i=E(r,n.key);if(!r||!i)return;let a=Math.min(i.stock,10);n.qty=Math.max(1,Math.min(a,t)),S(),U(!0),b.drawerOpen&&q(),A().path===`/cart`&&ct()}function Be(e,t=!0){let n=b.cart.lines[e];if(!n)return;let r=T(n.id),i={...n},a=()=>{b.cart.lines.splice(e,1),S(),U(!0);let t=O();V(`Removido ${r?r.name:`item`}. Seleção com ${t} ${t===1?`peça`:`peças`}.`),b.drawerOpen&&q();let n=A().path;n===`/cart`?Z({preserveFocus:!0}):n.startsWith(`/checkout`)&&b.cart.lines.length===0&&(window.location.hash=`#/cart`),H(`Removido: ${r?r.name:`item`}.`,`Desfazer`,()=>{let t=Math.min(e,b.cart.lines.length);b.cart.lines.splice(t,0,i),S(),U(!0),b.drawerOpen&&q(),A().path===`/cart`&&Z({preserveFocus:!0})})},s=document.querySelector(`.cart-line-row[data-line-index="${e}"]`);t&&s&&!o()?(s.classList.add(`is-removing`),setTimeout(a,240)):a()}var G=null;function Ve(){G===null&&(G=window.innerWidth-document.documentElement.clientWidth),document.body.style.overflow=`hidden`,G>0&&(document.body.style.paddingRight=`${G}px`)}function He(){document.body.style.overflow=``,document.body.style.paddingRight=``}function Ue(e){return Array.from(e.querySelectorAll(`a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`)).filter(e=>e.offsetParent!==null||e.getClientRects().length>0)}function We(e,t,n){if(e.key===`Escape`){e.preventDefault(),n();return}if(e.key!==`Tab`)return;let r=Ue(t);if(!r.length)return;let i=r[0],a=r[r.length-1];e.shiftKey&&document.activeElement===i?(e.preventDefault(),a.focus()):!e.shiftKey&&document.activeElement===a&&(e.preventDefault(),i.focus())}function Ge(){document.querySelectorAll(`.filter-dd`).forEach(e=>{let t=e.dataset.filterDd,n=b.openFilterDropdown===t,r=e.querySelector(`.filter-dd-btn`),i=e.querySelector(`.filter-dd-menu`);r&&r.setAttribute(`aria-expanded`,String(n)),i&&(i.hidden=!n)})}function K(){b.openFilterDropdown=null,b.drawerOpen&&qe(!1),b.mobileNavOpen&&Ye(!1),b.filterSheetOpen&&Qe(!1),b.zoomOpen&&et(!1)}function q(){let e=document.getElementById(`drawer`);if(!e)return;let t=k(`standard`,!0),n=O(),r=t.remainingForFree>0?`Faltam ${u(t.remainingForFree)} para entrega e montagem cortesia em Ribeirão Preto.`:`Entrega e montagem especializada cortesia desbloqueada.`;e.innerHTML=t.expanded.length===0?`
      <div class="drawer-head">
        <h2 class="t-h3" id="drawer-title" style="font-size:1.5rem">Sua seleção (0)</h2>
        <button type="button" class="icon-btn" data-action="close-drawer" aria-label="Fechar seleção">${F(`close`)}</button>
      </div>
      <div class="drawer-body" style="justify-content:center;align-items:center;text-align:center">
        <p class="t-h3" style="font-size:1.5rem">Nenhuma peça selecionada.</p>
        <a href="#/shop" class="btn btn-primary" data-action="close-drawer-nav">Explorar acervo</a>
      </div>`:`
    <div class="drawer-head">
      <h2 class="t-h3" id="drawer-title" style="font-size:1.5rem">Sua seleção (${n})</h2>
      <button type="button" class="icon-btn" data-action="close-drawer" aria-label="Fechar seleção">${F(`close`)}</button>
    </div>
    <div class="shipping-progress" style="margin-top:0">
      <span class="t-body-sm">${r}</span>
      <div class="shipping-track" aria-hidden="true">
        <div class="shipping-fill" style="width:${(t.freeProgress*100).toFixed(1)}%"></div>
      </div>
    </div>
    <div class="drawer-body">
      ${t.expanded.map((e,t)=>{let n=Math.min(e.variant.stock,10);return`
          <div class="drawer-line">
            <div class="drawer-thumb">${L(e.product,{altText:``,compactFallback:!0})}</div>
            <div style="min-width:0;display:flex;flex-direction:column;gap:4px">
              <a href="#/product/${e.product.id}" class="t-card-title" style="font-size:1rem;text-decoration:none" data-action="close-drawer-nav">${f(e.product.name)}</a>
              <span class="t-micro" style="color:var(--ink-muted)">${f(e.variant.label)}</span>
              <div class="stepper stepper--compact" style="margin-top:4px">
                <button type="button" class="stepper-btn" data-action="drawer-dec" data-line-index="${t}" aria-label="Diminuir quantidade" ${e.line.qty<=1?`disabled`:``}>${F(`minus`)}</button>
                <input type="number" class="stepper-input" data-action="drawer-qty-input" data-line-index="${t}" inputmode="numeric" min="1" max="${n}" value="${e.line.qty}" aria-label="Quantidade para ${f(e.product.name)}">
                <button type="button" class="stepper-btn" data-action="drawer-inc" data-line-index="${t}" aria-label="Aumentar quantidade" ${e.line.qty>=n?`disabled`:``}>${F(`plus`)}</button>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
              <span class="t-price" style="font-size:1rem">${u(e.lineTotal)}</span>
              <button type="button" class="icon-btn" style="width:32px;height:32px;min-width:32px;min-height:32px;border:0" data-action="drawer-remove" data-line-index="${t}" aria-label="Remover ${f(e.product.name)}">${F(`close`)}</button>
            </div>
          </div>`}).join(``)}
    </div>
    <div class="drawer-foot">
      <div style="display:flex;justify-content:space-between;align-items:baseline">
        <span class="t-body-sm">Subtotal</span>
        <span class="t-price" style="font-size:1.375rem">${u(t.subtotal)}</span>
      </div>
      <span class="t-micro" style="color:var(--ink-muted)">Curadoria gratuita inclusa · frete calculado no pedido.</span>
      <div class="drawer-btns">
        <a href="#/cart" class="btn btn-outline" data-action="close-drawer-nav">Ver seleção</a>
        <a href="#/checkout/details" class="btn btn-primary" data-action="close-drawer-nav">Avançar</a>
      </div>
    </div>`}function Ke(){K(),b.lastFocusEl=document.activeElement,b.drawerOpen=!0;let e=document.getElementById(`backdrop`),t=document.getElementById(`drawer`),n=document.getElementById(`header-bag-btn`);n&&n.setAttribute(`aria-expanded`,`true`),q(),e.hidden=!1,t.hidden=!1,t.classList.remove(`is-closing`),Ve(),requestAnimationFrame(()=>{e.classList.add(`is-open`),t.classList.add(`is-open`);let n=t.querySelector(`button, a`);n&&n.focus()})}function qe(e=!0){if(!b.drawerOpen)return;b.drawerOpen=!1;let t=document.getElementById(`backdrop`),n=document.getElementById(`drawer`),r=document.getElementById(`header-bag-btn`);r&&r.setAttribute(`aria-expanded`,`false`),t.classList.remove(`is-open`),n.classList.add(`is-closing`),n.classList.remove(`is-open`),He(),setTimeout(()=>{b.drawerOpen||(n.hidden=!0,n.classList.remove(`is-closing`),!b.mobileNavOpen&&!b.filterSheetOpen&&(t.hidden=!0))},o()?0:260),e&&b.lastFocusEl&&typeof b.lastFocusEl.focus==`function`&&b.lastFocusEl.focus()}function Je(){K(),b.lastFocusEl=document.activeElement,b.mobileNavOpen=!0;let t=document.getElementById(`backdrop`),n=document.getElementById(`mobile-nav`);n.innerHTML=`
    <div class="drawer-head">
      <span id="mobile-nav-title" class="sr-only">Menu de navegação</span>
      ${I(`header`,!1)}
      <button type="button" class="icon-btn icon-btn--dark" data-action="close-mobile-nav" aria-label="Fechar menu">${F(`close`)}</button>
    </div>
    <nav class="mobile-nav-list" aria-label="Menu mobile">
      <a href="#/shop" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">01</span><span>Acervo completo</span></a>
      <a href="#/shop?cat=sofas" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">02</span><span>Sofás</span></a>
      <a href="#/shop?cat=poltronas" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">03</span><span>Poltronas</span></a>
      <a href="#/shop?cat=jantar" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">04</span><span>Salas de Jantar</span></a>
      <a href="#/about" data-action="close-mobile-nav-link"><span class="t-micro mobile-nav-num">05</span><span>Curadoria &amp; Showroom</span></a>
    </nav>
    <div class="mobile-nav-footer">
      <a href="${f(e.brand.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary-dark btn-full">
        ${F(`whatsapp`)}
        <span>Agendar curadoria</span>
      </a>
      <p class="mobile-nav-address">Av. Norma Valério Corrêa, 316 · Jardim Botânico<br>Ribeirão Preto, SP · ${f(e.brand.phone)}</p>
    </div>`,t.hidden=!1,n.hidden=!1,Ve(),requestAnimationFrame(()=>{t.classList.add(`is-open`),n.classList.add(`is-open`);let e=n.querySelector(`button, a`);e&&e.focus()})}function Ye(e=!0){if(!b.mobileNavOpen)return;b.mobileNavOpen=!1;let t=document.getElementById(`backdrop`),n=document.getElementById(`mobile-nav`);t.classList.remove(`is-open`),n.classList.remove(`is-open`),He(),setTimeout(()=>{b.mobileNavOpen||(n.hidden=!0,!b.drawerOpen&&!b.filterSheetOpen&&(t.hidden=!0))},o()?0:260),e&&b.lastFocusEl&&typeof b.lastFocusEl.focus==`function`&&b.lastFocusEl.focus()}function Xe(){let t=document.getElementById(`filter-sheet`);if(!t)return;let n=j(A().params),r=e.products.filter(e=>M(e,n)).length;t.innerHTML=`
    <div class="sheet-grab" aria-hidden="true"></div>
    <div class="drawer-head">
      <h2 class="t-h3" id="filter-sheet-title" style="font-size:1.35rem">Filtros</h2>
      <button type="button" class="icon-btn" data-action="close-filter-sheet" aria-label="Fechar filtros">${F(`close`)}</button>
    </div>
    <div class="filter-sheet-body">
      ${we(n,`sheet`)}
    </div>
    <div class="filter-sheet-foot" style="display:flex;gap:10px;align-items:center">
      <button type="button" class="btn btn-outline" data-action="clear-all-filters">Limpar</button>
      <button type="button" class="btn btn-primary btn-full" data-action="close-filter-sheet">Ver ${r} ${r===1?`peça`:`peças`}</button>
    </div>`}function Ze(){K(),b.lastFocusEl=document.activeElement,b.filterSheetOpen=!0;let e=document.getElementById(`backdrop`),t=document.getElementById(`filter-sheet`);Xe(),e.hidden=!1,t.hidden=!1,Ve(),requestAnimationFrame(()=>{e.classList.add(`is-open`),t.classList.add(`is-open`);let n=t.querySelector(`button`);n&&n.focus()})}function Qe(e=!0){if(!b.filterSheetOpen)return;b.filterSheetOpen=!1;let t=document.getElementById(`backdrop`),n=document.getElementById(`filter-sheet`);t.classList.remove(`is-open`),n.classList.remove(`is-open`),He(),setTimeout(()=>{b.filterSheetOpen||(n.hidden=!0,!b.drawerOpen&&!b.mobileNavOpen&&(t.hidden=!0))},o()?0:260),e&&b.lastFocusEl&&typeof b.lastFocusEl.focus==`function`&&b.lastFocusEl.focus()}function J(){let e=document.getElementById(`zoom-img`);if(!e)return;let{scale:t,x:n,y:r}=b.zoomState;e.style.transform=`translate(${n}px, ${r}px) scale(${t})`}function $e(e){K(),b.lastFocusEl=document.activeElement,b.zoomOpen=!0,b.zoomState={scale:2,x:0,y:0};let t=document.getElementById(`zoom-dialog`);t.innerHTML=`
    <div class="zoom-bar">
      <span id="zoom-title" class="t-label">${f(e.name)} · Visualização ampliada</span>
      <div class="zoom-controls">
        <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-pan" data-dx="0" data-dy="48" aria-label="Mover para cima">↑</button>
        <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-pan" data-dx="0" data-dy="-48" aria-label="Mover para baixo">↓</button>
        <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-pan" data-dx="48" data-dy="0" aria-label="Mover para esquerda">←</button>
        <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-pan" data-dx="-48" data-dy="0" aria-label="Mover para direita">→</button>
        <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-out" aria-label="Reduzir zoom">${F(`minus`)}</button>
        <button type="button" class="icon-btn icon-btn--dark" data-action="zoom-in" aria-label="Ampliar zoom">${F(`plus`)}</button>
        <button type="button" class="icon-btn icon-btn--dark" data-action="close-zoom" aria-label="Fechar zoom">${F(`close`)}</button>
      </div>
    </div>
    <div class="zoom-stage">
      <img id="zoom-img" src="${f(e.gallery&&e.gallery.length>=3?b.pdp.crop===`detail`?e.gallery[1]:b.pdp.crop===`texture`?e.gallery[2]:e.gallery[0]:e.image)}" alt="${f(e.alt)}" width="800" height="1000" referrerpolicy="no-referrer" data-fallback-name="${f(e.name)}">
    </div>`,t.hidden=!1,Ve(),J();let n=t.querySelector(`[data-action="close-zoom"]`);n&&n.focus()}function et(e=!0){if(!b.zoomOpen)return;b.zoomOpen=!1;let t=document.getElementById(`zoom-dialog`);t.hidden=!0,t.innerHTML=``,He(),e&&b.lastFocusEl&&typeof b.lastFocusEl.focus==`function`&&b.lastFocusEl.focus()}function tt(){let e=document.querySelector(`[data-mast]`);if(!e)return()=>{};let t=e.querySelector(`.l1-mast-title`),n=Array.from(e.querySelectorAll(`.l1-mast-line`));if(!t||n.length<2)return()=>{};let r=!1,i=0,a=0,o=document.createElement(`canvas`).getContext(`2d`),s=()=>{if(r)return;let i=e.clientWidth;if(!i)return;a=i;let s=document.fonts&&document.fonts.check&&document.fonts.check(`400 100px Anton`)?`"Anton", sans-serif`:`"Impact", "Haettenschweiler", "Arial Narrow Bold", "Arial Narrow", sans-serif`,c=0;if(o&&(o.font=`400 100px ${s}`,n.forEach(e=>{let t=(e.textContent||``).trim().toUpperCase(),n=o.measureText(t).width+Math.max(0,t.length-1)*1;n>c&&(c=n)})),c||(e.style.setProperty(`--mast-fs`,`100px`),t.style.fontSize=`100px`,n.forEach(e=>{let t=e.getBoundingClientRect().width;t>c&&(c=t)})),!c)return;let l=window.innerWidth||1440,u=window.innerHeight||900,d=Math.max(52,Math.min(384,86*i/c));if(l>=1024){let e=Math.min(.56*u,520);d=Math.min(d,e/1.92),d=Math.max(52,d)}e.style.setProperty(`--mast-fs`,`${d}px`),t.style.fontSize=`${d}px`;let f=d*.86,p=d*.96,m=d*.2;if(o){o.font=`400 ${d}px ${s}`;let e=o.measureText(`NEXA`);e.actualBoundingBoxAscent&&(f=e.actualBoundingBoxAscent),e.fontBoundingBoxAscent&&(p=e.fontBoundingBoxAscent),typeof e.fontBoundingBoxDescent==`number`&&(m=e.fontBoundingBoxDescent)}let h=.96*d,g=(h-(p+m))/2+p,_=h+(h-(p+m))/2+p,v=g-f,y=_-f,b=d/100*c,x=v+.55*f,S=y+.55*f,C=Math.max(20,S-x),w=Math.min(.52*b,660),T=768/1376*w;T>C&&(T=C,w=1376/768*T);let E=(x+S)/2-T/2,ee=(i-w)/2;e.style.setProperty(`--cap`,`${f}px`),e.style.setProperty(`--photo-top`,`${E}px`),e.style.setProperty(`--photo-left`,`${ee}px`),e.style.setProperty(`--photo-w`,`${w}px`),e.classList.contains(`is-pending`)&&(e.classList.remove(`is-pending`),requestAnimationFrame(()=>{r||e.classList.add(`is-ready`)}))};(document.fonts&&document.fonts.load?Promise.race([document.fonts.load(`400 100px Anton`).catch(()=>{}),new Promise(e=>setTimeout(e,700))]):new Promise(e=>setTimeout(e,100))).then(()=>{r||s()}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{r||s()});let c=null;return typeof ResizeObserver<`u`&&(c=new ResizeObserver(()=>{let t=e.clientWidth;Math.abs(t-a)<1||(i&&cancelAnimationFrame(i),i=requestAnimationFrame(s))}),c.observe(e)),()=>{r=!0,i&&cancelAnimationFrame(i),c&&c.disconnect()}}var nt=null;function rt(e,{fixedRadius:t=80}={}){let n=document.getElementById(e);if(!n)return()=>{};let r=n.getContext(`2d`);if(!r)return()=>{};let i=172,a=172,s=1,c=0,l=!0,u=()=>{let e=n.getBoundingClientRect();i=e.width||172,a=e.height||172,s=Math.min(window.devicePixelRatio||1,2),n.width=Math.max(1,Math.round(i*s)),n.height=Math.max(1,Math.round(a*s))},d=e=>{r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,i,a);let n=o(),c=t*(n?1:1+.01*(1-Math.cos(e/8e3*Math.PI*2))),l=i*.5,u=a*.5,d=r.createRadialGradient(l,u,0,l,u,c);d.addColorStop(0,`rgba(211, 219, 158, .12)`),d.addColorStop(1,`rgba(211, 219, 158, 0)`),r.fillStyle=d,r.beginPath(),r.arc(l,u,c,0,Math.PI*2),r.fill();let f=[1,.86,.73,.61,.5,.39,.28],p=n?0:e/1e3;for(let e=0;e<7;e++){let t=c*f[e],n=e*.9;r.beginPath();for(let e=0;e<120;e++){let i=e/120*Math.PI*2,a=t*(1+.012*Math.sin(3*i+n+p*.05)+.007*Math.sin(5*i+2*n)),o=l+Math.cos(i)*a,s=u+Math.sin(i)*a;e===0?r.moveTo(o,s):r.lineTo(o,s)}r.closePath(),r.lineWidth=e===0?2:1,r.strokeStyle=`rgba(238, 240, 227, ${(.9-e*.08).toFixed(2)})`,r.stroke()}},f=e=>{c=0,!l||document.hidden||o()||(d(e),c=requestAnimationFrame(f))},p=()=>{o()?d(0):!c&&l&&!document.hidden&&(c=requestAnimationFrame(f))},m=()=>{c&&=(cancelAnimationFrame(c),0)},h=new ResizeObserver(()=>{u(),o()&&d(0)});h.observe(n),u();let g=new IntersectionObserver(e=>{l=!e[0]||e[0].isIntersecting,l?p():m()},{threshold:.05});return g.observe(n),o()?d(0):p(),()=>{m(),h.disconnect(),g.disconnect()}}var Y=[];function it(){for(let e of Y)e.disconnect();Y=[]}function at(e){it();let t=Array.from(document.querySelectorAll(`.reveal-panel`));if(!o()&&t.length){let e=window.innerHeight||900,n=[];for(let r of t)r.getBoundingClientRect().top<e*.92?r.classList.add(`is-visible`):(r.classList.add(`is-hidden`),n.push(r));if(n.length){let e=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&(n.target.classList.remove(`is-hidden`),n.target.classList.add(`is-visible`),e.unobserve(n.target))},{threshold:.14,rootMargin:`0px 0px -6% 0px`});n.forEach(t=>e.observe(t)),Y.push(e)}}let n=document.getElementById(`l7-panel`);if(n&&!o()){let e=!1,t=()=>{if(e)return;e=!0;let t=Array.from(n.querySelectorAll(`.count-num`)),r=performance.now(),i=(e,t)=>{let n=e.dataset.countType,r=Number(e.dataset.target)*t;return n===`brl0`?`R$ 0`:n===`int`?Math.round(r).toLocaleString(`pt-BR`):n===`dec1`?r.toFixed(1).replace(`.`,`,`):String(Math.round(r))},a=e=>{let n=Math.min(1,(e-r)/1100),o=1-(1-n)**3;for(let e of t)e.textContent=i(e,o);n<1&&requestAnimationFrame(a)};requestAnimationFrame(a)},r=new IntersectionObserver(e=>{e[0]&&e[0].isIntersecting&&(t(),r.disconnect())},{threshold:.25});r.observe(n),Y.push(r)}if(e.path.startsWith(`/product/`)){let e=document.getElementById(`pdp-main-buy-row`),t=document.getElementById(`pdp-sticky-bar`),n=document.querySelector(`.site-footer`);if(e&&t){let r=!1,i=!1,a=()=>{let e=r&&!i;t.classList.toggle(`is-shown`,e),t.setAttribute(`aria-hidden`,String(!e))},o=new IntersectionObserver(e=>{let t=e[0];t&&(r=!t.isIntersecting&&t.boundingClientRect.top<120,a())},{threshold:0});if(o.observe(e),Y.push(o),n){let e=new IntersectionObserver(e=>{i=e[0]?e[0].isIntersecting:!1,a()},{threshold:0});e.observe(n),Y.push(e)}}}}function ot(e){if(e.path===`/`)return`Nexa Interiores — Mobiliário de Alto Padrão e Curadoria Gratuita`;if(e.path===`/shop`)return`Acervo · Nexa Interiores`;if(e.path===`/about`)return`Curadoria & Showroom · Nexa Interiores`;if(e.path.startsWith(`/product/`)){let t=T(e.path.slice(9));return t?`${t.name} · Nexa Interiores`:`Peça não encontrada · Nexa Interiores`}return e.path===`/cart`?`Sua seleção · Nexa Interiores`:e.path===`/checkout/details`?`Pedido · Dados · Nexa Interiores`:e.path===`/checkout/shipping`?`Pedido · Entrega · Nexa Interiores`:e.path===`/checkout/payment`?`Pedido · Pagamento · Nexa Interiores`:e.path===`/checkout/confirmation`?`Pedido confirmado · Nexa Interiores`:`Página não encontrada · Nexa Interiores`}function st(e){return e.path===`/`||e.path===``?Ce():e.path===`/shop`?Oe(e.params):e.path===`/about`?ke():e.path.startsWith(`/product/`)?je(e.path.slice(9)):e.path===`/cart`?Ne():e.path===`/checkout/details`?Le(`details`):e.path===`/checkout/shipping`?Le(`shipping`):e.path===`/checkout/payment`?Le(`payment`):e.path===`/checkout/confirmation`?Le(`confirmation`):Re()}function ct(e=``){let t=k(`standard`,!0);if(t.expanded.length===0){Z({preserveFocus:!0});return}let n=document.getElementById(`cart-summary-panel`);n&&(n.innerHTML=Me(t,{mode:`cart`,showMethod:!1,promoError:e})),document.querySelectorAll(`.cart-line-row`).forEach((e,n)=>{let r=t.expanded[n];if(!r)return;let i=e.querySelector(`.cart-line-actions .t-price`);i&&(i.textContent=u(r.lineTotal));let a=e.querySelector(`[data-action="cart-dec"]`),o=e.querySelector(`[data-action="cart-inc"]`),s=e.querySelector(`[data-action="cart-qty-input"]`),c=Math.min(r.variant.stock,10);a&&(a.disabled=r.line.qty<=1),o&&(o.disabled=r.line.qty>=c),s&&(s.value=String(r.line.qty))});let r=document.querySelector(`.shipping-progress`);if(r){let e=t.remainingForFree>0?`Faltam ${u(t.remainingForFree)} para entrega e montagem cortesia em Ribeirão Preto e região.`:`Entrega e montagem especializada cortesia desbloqueada.`,n=r.querySelector(`span`),i=r.querySelector(`.shipping-fill`);n&&(n.textContent=e),i&&(i.style.width=`${(t.freeProgress*100).toFixed(1)}%`)}let i=document.querySelector(`.sticky-bottom-bar .t-price`);i&&(i.textContent=`Total ${u(t.total)}`);let a=document.querySelector(`section .section-head .t-micro`),o=O();a&&(a.textContent=`${o} ${o===1?`peça`:`peças`}`)}var lt=``,X=null;function Z({preserveFocus:e=!1}={}){let t=A(),n=document.getElementById(`main`);if(!n)return;document.body.classList.toggle(`route-shop`,t.path===`/shop`),document.body.classList.toggle(`route-product`,t.path.startsWith(`/product/`)),xe(t);let r=st(t);if(!r)return;nt&&=(nt(),null);let i=()=>{if(n.innerHTML=r,e||window.scrollTo({top:0,behavior:`instant`}),n.querySelectorAll(`img`).forEach(e=>{e.complete&&e.naturalWidth===0&&be(e)}),t.path===`/`?nt=tt():t.path===`/checkout/confirmation`&&(nt=rt(`confirm-ring-canvas`,{fixedRadius:80})),at(t),b.scrollTargetAfterRender){let e=b.scrollTargetAfterRender;b.scrollTargetAfterRender=null,requestAnimationFrame(()=>{let t=document.getElementById(e);t&&t.scrollIntoView({behavior:o()?`auto`:`smooth`})})}},a=lt!==t.path;if(lt=t.path,X&&typeof X.skipTransition==`function`){try{X.skipTransition()}catch{}X=null}a&&!e&&document.startViewTransition&&!o()?(X=document.startViewTransition(i),X.finished.finally(()=>{X=null}).catch(()=>{})):i();let s=ot(t);document.title=s,e||(window.scrollTo({top:0,behavior:`instant`}),requestAnimationFrame(()=>{let e=n.querySelector(`h1`);e&&e.focus({preventScroll:!0})}),V(s))}var ut=null;function Q(t,{animateGrid:n=!0}={}){let r=de(t);try{history.replaceState(null,``,r)}catch{window.location.hash=r}xe(A());let i=fe(e.products.filter(e=>M(e,t)),t.sort),a=Ee(t),s=De(t),c=document.getElementById(`shop-heading`),l=document.getElementById(`shop-breadcrumb`),u=document.getElementById(`shop-count`),d=document.getElementById(`shop-filter-dropdowns`),p=document.getElementById(`shop-grid-stage`),m=document.querySelector(`.shop-toolbar`),h=document.querySelector(`.mobile-filter-trigger span`);if(c&&(c.textContent=s),l){let e=t.cats.length===1?D(t.cats[0]):null;l.innerHTML=e?`<a href="#/">Início</a><span aria-hidden="true">/</span><a href="#/shop">Acervo</a><span aria-hidden="true">/</span><span>${f(e.name)}</span>`:`<a href="#/">Início</a><span aria-hidden="true">/</span><span>Acervo</span>`}if(u&&(u.textContent=`Exibindo ${i.length} de ${e.products.length}`),h&&(h.textContent=`Filtros${a.length?` (${a.length})`:``}`),d&&(d.innerHTML=Te(t)),b.filterSheetOpen&&Xe(),m){let e=document.getElementById(`shop-active-row`);if(a.length){let t=`
        <div class="active-filters-row" id="shop-active-row">
          <span class="t-micro" style="color:var(--ink-muted)">Filtros:</span>
          ${a.map(e=>`
            <button type="button" class="active-chip" data-action="remove-active-filter" data-group="${e.group}" data-val="${f(e.val)}" aria-label="Remover filtro ${f(e.label)}">
              <span>${f(e.label)}</span><span aria-hidden="true">×</span>
            </button>
          `).join(``)}
          <button type="button" class="text-link" data-action="clear-all-filters">Limpar tudo</button>
        </div>`;e?e.outerHTML=t:m.insertAdjacentHTML(`beforeend`,t)}else e&&e.remove()}if(p){let e=()=>{p.classList.remove(`is-filtering`),p.innerHTML=i.length?`
        <div class="product-grid product-grid--shop">
          ${i.map((e,t)=>R(e,{eager:t===0})).join(``)}
        </div>`:`
        <div class="empty-state">
          ${F(`empty-rings`)}
          <span class="t-h3" style="font-size:1.35rem">Nenhuma peça corresponde a essa combinação.</span>
          <p class="t-body" style="color:var(--ink-muted)">Remova um filtro ou explore todo o acervo.</p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px">
            <button type="button" class="btn btn-primary" data-action="clear-all-filters">Limpar filtros</button>
            ${a.map(e=>`
              <button type="button" class="active-chip" data-action="remove-active-filter" data-group="${e.group}" data-val="${f(e.val)}" aria-label="Remover filtro ${f(e.label)}">
                <span>${f(e.label)}</span><span aria-hidden="true">×</span>
              </button>
            `).join(``)}
          </div>
        </div>`,o()||(p.classList.add(`is-entering`),p.querySelectorAll(`.p-card`).forEach((e,t)=>{t<12&&(e.style.animationDelay=`${t*30}ms`)}),setTimeout(()=>p.classList.remove(`is-entering`),600))};n&&!o()?(p.classList.add(`is-filtering`),setTimeout(e,120)):e()}}function $(e,t){if(!e)return;let n=e.name,r=document.getElementById(`err-${n}`),i=document.getElementById(`slot-${n}`);t?(e.setAttribute(`aria-invalid`,`true`),r&&(r.id=`err-${n}`,r.className=`field-error`,r.innerHTML=`${F(`error`)}<span>${f(t)}</span>`,e.setAttribute(`aria-describedby`,`err-${n}`)),i&&n!==`ccNumber`&&(i.innerHTML=``)):(e.removeAttribute(`aria-invalid`),r&&(r.className=``,r.innerHTML=``),e.removeAttribute(`aria-describedby`),i&&String(e.value||``).trim().length>0&&n!==`ccNumber`?i.innerHTML=`<span style="color:var(--success)">${F(`check`)}</span>`:i&&n!==`ccNumber`&&(i.innerHTML=``))}if(document.addEventListener(`click`,t=>{let n=t.target.closest(`[data-scroll]`);if(n){t.preventDefault();let e=n.dataset.scroll;if(A().path===`/`){let t=document.getElementById(e);t&&t.scrollIntoView({behavior:o()?`auto`:`smooth`})}else b.scrollTargetAfterRender=e,window.location.hash=`#/`;return}b.openFilterDropdown&&!t.target.closest(`.filter-dd`)&&(b.openFilterDropdown=null,Ge());let r=t.target.closest(`[data-action]`);if(!r){b.quickAddVariantProductId&&!t.target.closest(`[data-variant-sheet]`)&&(b.quickAddVariantProductId=null,Z({preserveFocus:!0}));return}let i=r.dataset.action;switch(i){case`open-drawer`:Ke();break;case`close-drawer`:qe(!0);break;case`close-drawer-nav`:qe(!1);break;case`open-mobile-nav`:Je();break;case`close-mobile-nav`:Ye(!0);break;case`close-mobile-nav-link`:Ye(!1);break;case`open-filter-sheet`:Ze();break;case`close-filter-sheet`:Qe(!0);break;case`close-zoom`:et(!0);break;case`open-zoom`:{let e=T(A().path.slice(9));e&&$e(e);break}case`zoom-in`:b.zoomState.scale=Math.min(4,b.zoomState.scale+.5),J();break;case`zoom-out`:b.zoomState.scale=Math.max(1,b.zoomState.scale-.5),J();break;case`zoom-pan`:b.zoomState.x+=Number(r.dataset.dx||0),b.zoomState.y+=Number(r.dataset.dy||0),J();break;case`l2-variant`:{let t=r.dataset.variantKey;b.l2VariantKey=t;let n=T(`poltrona-terracota`)||e.products[0],i=E(n,t),a=document.getElementById(`l2-price`),o=document.getElementById(`l2-add-btn`);document.querySelectorAll(`[data-action="l2-variant"]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.variantKey===t))}),a&&i&&(a.textContent=n.priceOnRequest?`Valor sob consulta`:u(i.price)),o&&i&&(n.priceOnRequest?o.setAttribute(`href`,ae(n,i)):(o.dataset.variantKey=i.key,o.textContent=`Adicionar à seleção · ${u(i.price)}`));break}case`l2-add`:W(r.dataset.productId,r.dataset.variantKey,1,{openDrawerOnAdd:!0});break;case`l5-tab`:{let e=r.dataset.catId;if(e===b.activeCategoryTab)return;b.activeCategoryTab=e,document.querySelectorAll(`[data-action="l5-tab"]`).forEach(t=>{t.setAttribute(`aria-expanded`,String(t.dataset.catId===e))});let t=document.getElementById(`l5-event-card`);t&&(r.after(t),o()?t.innerHTML=Se(e):(t.classList.add(`is-swapping`),setTimeout(()=>{t.innerHTML=Se(e),t.classList.remove(`is-swapping`)},140)));break}case`pdp-acc-tab`:{let e=r.dataset.accId;b.pdp.accordion=e,document.querySelectorAll(`[data-action="pdp-acc-tab"]`).forEach(t=>{t.setAttribute(`aria-expanded`,String(t.dataset.accId===e))});let t=document.getElementById(`pdp-acc-card`),n=T(b.pdp.id);t&&n&&(r.after(t),t.innerHTML=Ae(n,e));break}case`quote-prev`:case`quote-next`:{let t=e.googleReviews&&e.googleReviews.items&&e.googleReviews.items.length?e.googleReviews.items:e.testimonials;if(!t||!t.length)break;let n=i===`quote-next`?1:-1;b.activeQuoteIndex=(b.activeQuoteIndex+n+t.length)%t.length;let r=document.getElementById(`l9-quote-stage`),a=document.getElementById(`quote-counter`),s=t[b.activeQuoteIndex],c=()=>{r&&(r.innerHTML=`
            <p class="t-quote quote-text">${f(s.quote)}</p>
            <div class="quote-attr">
              <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                <rect x="0.5" y="0.5" width="31" height="31" rx="2" fill="#C8D3B3" stroke="#1B2A1F" stroke-width="1"/>
                <text x="16" y="20" text-anchor="middle" fill="#1B2A1F" font-family="Hanken Grotesk, sans-serif" font-size="12" font-weight="600">${f(s.initials)}</text>
              </svg>
              <div>
                <div class="quote-name">${f(s.name)}</div>
                <div class="quote-role">${f(s.role)}</div>
              </div>
            </div>`),a&&(a.textContent=`${b.activeQuoteIndex+1} / ${t.length}`)};r&&!o()?(r.classList.add(`is-fading`),setTimeout(()=>{c(),r.classList.remove(`is-fading`)},160)):c();break}case`quick-add`:{let e=r.dataset.productId,t=T(e);if(!t)return;if(t.variants.length===1)W(t.id,t.variants[0].key,1)&&!o()&&(r.innerHTML=F(`check`),setTimeout(()=>{document.body.contains(r)&&(r.innerHTML=F(`plus`))},1200));else{b.quickAddVariantProductId=b.quickAddVariantProductId===e?null:e;let n=r.closest(`.p-card`);if(n&&(n.outerHTML=R(t),b.quickAddVariantProductId)){let t=document.querySelector(`[data-variant-sheet="${e}"] .variant-mini-chip:not(:disabled)`);t&&t.focus()}}break}case`close-variant-sheet`:{let e=b.quickAddVariantProductId;b.quickAddVariantProductId=null;let t=r.closest(`[data-variant-sheet]`)?.closest(`.p-card`),n=e&&T(e);t&&n&&(t.outerHTML=R(n),document.querySelector(`.quick-add-btn[data-product-id="${e}"]`)?.focus());break}case`pick-quick-variant`:{let e=r.dataset.productId,t=r.dataset.variantKey,n=T(e);b.quickAddVariantProductId=null;let i=r.closest(`.p-card`);i&&n&&(i.outerHTML=R(n)),W(e,t,1),document.querySelector(`.quick-add-btn[data-product-id="${e}"]`)?.focus();break}case`toggle-filter-dd`:{let e=r.dataset.ddGroup;b.openFilterDropdown=b.openFilterDropdown===e?null:e,Ge();break}case`clear-dd-group`:{let e=r.dataset.ddGroup,t=j(A().params);e===`cat`?t.cats=[]:e===`price`?t.prices=[]:e===`tone`?t.tones=[]:e===`mood`&&(t.moods=[]),Q(t),document.querySelector(`.filter-dd-btn[data-dd-group="${e}"]`)?.focus();break}case`filter-cat`:{let e=j(A().params),t=r.dataset.val,n=!!r.closest(`.filter-dd-menu`),i=e.cats.indexOf(t);if(i>=0?e.cats.splice(i,1):e.cats.push(t),Q(e),n){let e=document.querySelector(`.filter-dd-opt[data-group="cat"][data-val="${t}"]`);e&&!e.disabled&&e.focus()}break}case`filter-multi`:{let e=j(A().params),t={price:`prices`,tone:`tones`,mood:`moods`},n=r.dataset.group,i=t[n],a=r.dataset.val;if(!i)return;let o=!!r.closest(`.filter-dd-menu`),s=e[i].indexOf(a);if(s>=0?e[i].splice(s,1):e[i].push(a),Q(e),o){let e=document.querySelector(`.filter-dd-opt[data-group="${n}"][data-val="${a}"]`);e&&!e.disabled&&e.focus()}break}case`filter-toggle`:{let e=j(A().params),t=r.dataset.key;e[t]=!e[t],Q(e);break}case`remove-active-filter`:{let e=j(A().params),t=r.dataset.group,n=r.dataset.val;if(t===`cat`)e.cats=e.cats.filter(e=>e!==n);else if(t===`price`)e.prices=e.prices.filter(e=>e!==n);else if(t===`tone`)e.tones=e.tones.filter(e=>e!==n);else if(t===`mood`)e.moods=e.moods.filter(e=>e!==n);else if(t===`sale`)e.sale=!1;else if(t===`stock`)e.stock=!1;else if(t===`q`){e.q=``;let t=document.getElementById(`shop-search`);t&&(t.value=``)}Q(e);break}case`clear-all-filters`:{let e=j(A().params);e.cats=[],e.moods=[],e.prices=[],e.tones=[],e.sale=!1,e.stock=!1,e.q=``;let t=document.getElementById(`shop-search`);t&&(t.value=``),Q(e);break}case`clear-search`:{let e=j(A().params);e.q=``;let t=document.getElementById(`shop-search`);t&&(t.value=``),Q(e);break}case`pdp-crop`:b.pdp.crop=r.dataset.crop,Z({preserveFocus:!0});break;case`pdp-qty-dec`:b.pdp.qty=Math.max(1,b.pdp.qty-1),Z({preserveFocus:!0});break;case`pdp-qty-inc`:{let e=E(T(b.pdp.id),b.pdp.variantKey),t=e?Math.min(e.stock,10):1;b.pdp.qty=Math.min(t,b.pdp.qty+1),Z({preserveFocus:!0});break}case`pdp-add`:W(b.pdp.id,b.pdp.variantKey,b.pdp.qty,{openDrawerOnAdd:!0});break;case`pdp-notify-toggle`:b.pdp.notifyOpen=!b.pdp.notifyOpen,Z({preserveFocus:!0});break;case`cart-dec`:case`drawer-dec`:{let e=Number(r.dataset.lineIndex);b.cart.lines[e]&&ze(e,b.cart.lines[e].qty-1);break}case`cart-inc`:case`drawer-inc`:{let e=Number(r.dataset.lineIndex);b.cart.lines[e]&&ze(e,b.cart.lines[e].qty+1);break}case`cart-remove`:Be(Number(r.dataset.lineIndex),!0);break;case`drawer-remove`:Be(Number(r.dataset.lineIndex),!1);break;case`remove-promo`:b.cart.promo=null,S(),Z({preserveFocus:!0});break;case`toggle-checkout-summary`:b.checkoutUi.summaryOpenMobile=!b.checkoutUi.summaryOpenMobile,Z({preserveFocus:!0});break;case`care-toast`:H(`As orientações de conservação de madeiras, mármores e tecidos constam na ficha de cada peça.`);break;case`footer-shipping-toast`:H(`Entrega e montagem especializada gratuita acima de R$ 15.000 em Ribeirão Preto e região · Transporte dedicado para todo o Brasil.`);break;case`legal-toast`:H(`Privacidade (LGPD): seus dados de seleção ficam salvos apenas no seu navegador para facilitar o atendimento.`);break;case`venn-pick`:{let t=r.dataset.venn;b.activeVenn=b.activeVenn===t?null:t,document.querySelectorAll(`.venn-group`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.venn===b.activeVenn))});let n=document.getElementById(`venn-caption`);n&&(n.textContent=b.activeVenn?e.copy.vennCaptions[b.activeVenn]:e.copy.vennDefault);break}}}),document.getElementById(`backdrop`).addEventListener(`click`,()=>K()),document.addEventListener(`input`,e=>{let t=e.target;if(t.id===`shop-search`){clearTimeout(ut);let e=t.value;ut=setTimeout(()=>{let t=j(A().params);t.q=e,Q(t)},200)}else if(t.name===`ccNumber`){let e=t.selectionStart||0,n=t.value.slice(0,e).replace(/\D/g,``).length,r=t.value.replace(/\D/g,``),i=he(r),a=ge(r);t.value=a;let o=0,s=0;for(;o<a.length&&s<n;)/\d/.test(a[o])&&s++,o++;t.setSelectionRange&&t.setSelectionRange(o,o);let c=document.getElementById(`slot-ccNumber`);c&&(c.innerHTML=i?`<span class="t-micro" style="color:var(--ink-muted)">${i}</span>`:``),t.getAttribute(`aria-invalid`)===`true`&&$(t,P(`ccNumber`,t.value))}else if(t.name===`ccExp`){let n=t.value.replace(/\D/g,``).slice(0,4);t.value=n.length>=3?`${n.slice(0,2)} / ${n.slice(2)}`:n.length===2&&e.inputType!==`deleteContentBackward`?`${n} / `:n,t.getAttribute(`aria-invalid`)===`true`&&$(t,P(`ccExp`,t.value))}else if(t.name===`ccCvc`){let e=document.getElementById(`co-cc-number`),n=e?he(e.value.replace(/\D/g,``)):``,r=n===`Amex`?4:3;t.value=t.value.replace(/\D/g,``).slice(0,r),t.getAttribute(`aria-invalid`)===`true`&&$(t,P(`ccCvc`,t.value,{brand:n}))}else{if(t.name===`zip`||t.name===`billZip`){let e=t.value.replace(/\D/g,``).slice(0,8);t.value=e.length>5?`${e.slice(0,5)}-${e.slice(5)}`:e}t.closest(`#checkout-details-form, #checkout-shipping-form, #checkout-payment-form`)&&(t.name in b.checkout&&t.type!==`checkbox`&&!t.name.startsWith(`cc`)&&(b.checkout[t.name]=t.value,w()),t.getAttribute(`aria-invalid`)===`true`&&$(t,P(t.name,t.value)))}}),document.addEventListener(`change`,e=>{let t=e.target;if(t.id===`shop-sort`){let e=j(A().params);e.sort=t.value,Q(e)}else if(t.name===`pdp-variant`)b.pdp.variantKey=t.value,b.pdp.qty=1,b.pdp.notifyOpen=!1,Z({preserveFocus:!0}),document.querySelector(`input[name="pdp-variant"][value="${t.value}"]`)?.focus();else if(t.name===`shippingMethod`){let e=document.getElementById(`checkout-shipping-form`);if(e)for(let t of[`address1`,`address2`,`city`,`state`,`zip`])e.elements[t]&&(b.checkout[t]=e.elements[t].value);b.checkout.shippingMethod=t.value,w();let n=k(b.checkout.shippingMethod,!0),r=document.querySelector(`.checkout-summary-desktop`),i=document.querySelector(`[data-action="toggle-checkout-summary"]`);i&&(i.textContent=`${b.checkoutUi.summaryOpenMobile?`Ocultar`:`Ver`} resumo da seleção · ${u(n.total)}`),r&&(r.innerHTML=`<div>${n.expanded.map(e=>`
        <div class="checkout-line-mini">
          <div style="display:flex;align-items:center;gap:12px;min-width:0">
            <div class="checkout-mini-thumb">${L(e.product,{altText:``,compactFallback:!0})}</div>
            <div style="min-width:0">
              <div class="t-body-sm" style="color:var(--paper);font-weight:500">${f(e.product.name)}</div>
              <div class="t-micro" style="color:rgba(238,240,227,.75)">${f(e.variant.label)} · × ${e.line.qty}</div>
            </div>
          </div>
          <span class="t-price" style="font-size:1rem">${u(e.lineTotal)}</span>
        </div>`).join(``)}</div>${Me(n,{mode:`checkout`,showMethod:!0})}`)}else if(t.name===`letterOptIn`)b.checkout.letterOptIn=t.checked,w();else if(t.id===`co-bill-same`){b.checkout.billingSame=t.checked,w();let e=document.getElementById(`billing-address-fields`);e&&(e.hidden=t.checked)}else t.tagName===`SELECT`&&(t.name===`state`||t.name===`billState`)&&(b.checkout[t.name]=t.value,w(),$(t,P(t.name,t.value)))}),document.addEventListener(`focusout`,e=>{let t=e.target;if(t.id===`pdp-qty-input`){let e=E(T(b.pdp.id),b.pdp.variantKey),n=e?Math.min(e.stock,10):1,r=parseInt(t.value,10);b.pdp.qty=Number.isFinite(r)?Math.max(1,Math.min(n,r)):1,Z({preserveFocus:!0})}else if(t.dataset.action===`cart-qty-input`||t.dataset.action===`drawer-qty-input`){let e=Number(t.dataset.lineIndex),n=parseInt(t.value,10);ze(e,Number.isFinite(n)?n:1)}else if(t.id===`letter-email`){let e=document.getElementById(`letter-error-slot`),n=t.value.trim(),r=``;n?N.test(n)||(r=`Esse e-mail parece incompleto. Confira o @ e o domínio.`):r=`Informe seu e-mail para agendar a curadoria.`,r?(t.setAttribute(`aria-invalid`,`true`),e&&(e.innerHTML=`<div class="letter-error" id="letter-err">${F(`error`)}<span>${f(r)}</span></div>`),t.setAttribute(`aria-describedby`,`letter-err`)):(t.removeAttribute(`aria-invalid`),t.removeAttribute(`aria-describedby`),e&&(e.innerHTML=``))}else if(t.closest(`#checkout-details-form, #checkout-shipping-form, #checkout-payment-form`)&&t.name&&!t.readOnly&&t.type!==`checkbox`&&t.type!==`radio`){let e=document.getElementById(`co-cc-number`),n=e?he(e.value.replace(/\D/g,``)):``;t.name in b.checkout&&!t.name.startsWith(`cc`)&&(b.checkout[t.name]=t.value,w()),$(t,P(t.name,t.value,{brand:n}))}}),document.addEventListener(`submit`,t=>{let n=t.target;if(n.id===`letter-form`){t.preventDefault();let n=document.getElementById(`letter-email`),r=document.getElementById(`letter-error-slot`),i=n?n.value.trim():``,a=``;if(i?N.test(i)||(a=`Esse e-mail parece incompleto. Confira o @ e o domínio.`):a=`Informe seu e-mail para agendar a curadoria.`,a)n.setAttribute(`aria-invalid`,`true`),r&&(r.innerHTML=`<div class="letter-error" id="letter-err">${F(`error`)}<span>${f(a)}</span></div>`),n.setAttribute(`aria-describedby`,`letter-err`),n.focus(),V(a);else{h(v,i);let t=document.getElementById(`letter-form-slot`);t&&(t.innerHTML=`<div class="letter-success-label">${f(e.copy.letterSuccess)}</div>`),V(e.copy.letterSuccess)}}else if(n.dataset.action===`apply-promo`){t.preventDefault();let r=n.querySelector(`input[name="promo"]`),i=(r?r.value:``).trim().toUpperCase();if(e.promoCodes[i])b.cart.promo=i,S(),Z({preserveFocus:!0}),H(`Cupom ${i} aplicado.`);else{let e=`Código não reconhecido. Experimente NEXA10 para 10% de cortesia.`;A().path===`/cart`?ct(e):H(e)}}else if(n.id===`pdp-notify-form`){t.preventDefault();let e=document.getElementById(`pdp-notify-email`),n=e?e.value.trim():``;if(!N.test(n)){H(`Informe um e-mail válido, como nome@exemplo.com.br.`),e&&e.focus();return}b.pdp.notifyOpen=!1,Z({preserveFocus:!0}),H(`Enviaremos prazo e amostras de acabamento para ${n}.`)}else if(n.id===`confirm-account-form`){t.preventDefault();let e=document.getElementById(`confirm-pw`),n=document.getElementById(`confirm-pw-err`);if(!e||e.value.trim().length<8){e&&(e.setAttribute(`aria-invalid`,`true`),e.setAttribute(`aria-describedby`,`confirm-pw-err`),e.focus()),n&&(n.innerHTML=`<div class="field-error">${F(`error`)}<span>A senha deve ter ao menos 8 caracteres.</span></div>`);return}b.checkoutUi.accountSaved=!0,Z({preserveFocus:!0}),H(`Perfil salvo neste dispositivo.`)}else if(n.id===`checkout-details-form`){t.preventDefault();let e=[`email`,`firstName`,`lastName`,`phone`],r=null,i=0;for(let t of e){let e=n.elements[t];if(!e)continue;b.checkout[t]=e.value;let a=P(t,e.value);$(e,a),a&&(i++,r||=e)}if(w(),i>0){V(`${i} ${i===1?`campo precisa`:`campos precisam`} de atenção`),r&&r.focus();return}window.location.hash=`#/checkout/shipping`}else if(n.id===`checkout-shipping-form`){t.preventDefault();let e=[`address1`,`city`,`state`,`zip`];b.checkout.address2=n.elements.address2?n.elements.address2.value:``;let r=null,i=0;for(let t of e){let e=n.elements[t];if(!e)continue;b.checkout[t]=e.value;let a=P(t,e.value);$(e,a),a&&(i++,r||=e)}if(w(),i>0){V(`${i} ${i===1?`campo precisa`:`campos precisam`} de atenção`),r&&r.focus();return}window.location.hash=`#/checkout/payment`}else if(n.id===`checkout-payment-form`){if(t.preventDefault(),b.checkoutUi.placing)return;let e=n.elements.ccNumber,r=e?he(e.value.replace(/\D/g,``)):``,i=[`ccName`,`ccNumber`,`ccExp`,`ccCvc`];b.checkout.billingSame||i.push(`billAddress1`,`billCity`,`billState`,`billZip`);let a=null,s=0;for(let e of i){let t=n.elements[e];if(!t)continue;e in b.checkout&&!e.startsWith(`cc`)&&(b.checkout[e]=t.value);let i=P(e,t.value,{brand:r});$(t,i),i&&(s++,a||=t)}if(s>0){V(`${s} ${s===1?`campo precisa`:`campos precisam`} de atenção`),a&&a.focus();return}b.checkoutUi.placing=!0;let c=document.getElementById(`place-order-btn`);c&&(c.disabled=!0,c.setAttribute(`aria-busy`,`true`),c.innerHTML=`${F(`spinner`)}<span>Confirmando pedido…</span>`);let l=o()?150:1e3;setTimeout(()=>{let e=k(b.checkout.shippingMethod,!0);b.lastOrder={orderNumber:`NX-${String(Date.now()%1e5).padStart(5,`0`)}`,firstName:b.checkout.firstName.trim(),lastName:b.checkout.lastName.trim(),email:b.checkout.email.trim(),address1:b.checkout.address1.trim(),address2:b.checkout.address2.trim(),city:b.checkout.city.trim(),state:b.checkout.state,zip:b.checkout.zip.trim(),methodName:e.shippingMethod.name,arrivalDate:ue(e.shippingMethod.maxDays),lines:e.expanded.map(e=>({product:e.product,variant:e.variant,qty:e.line.qty,lineTotal:e.lineTotal})),totals:{subtotal:e.subtotal,promoCode:e.promoCode,discount:e.discount,shipping:e.shipping,tax:e.tax,total:e.total}},b.cart.lines=[],b.cart.promo=null,S(),U(!1),b.checkoutUi.placing=!1,b.checkoutUi.accountSaved=!1,window.location.hash=`#/checkout/confirmation`},l)}}),document.addEventListener(`keydown`,t=>{if(b.zoomOpen){let e=document.getElementById(`zoom-dialog`);if(t.key===`ArrowUp`){t.preventDefault(),b.zoomState.y+=48,J();return}if(t.key===`ArrowDown`){t.preventDefault(),b.zoomState.y-=48,J();return}if(t.key===`ArrowLeft`){t.preventDefault(),b.zoomState.x+=48,J();return}if(t.key===`ArrowRight`){t.preventDefault(),b.zoomState.x-=48,J();return}We(t,e,()=>et(!0));return}if(b.drawerOpen){We(t,document.getElementById(`drawer`),()=>qe(!0));return}if(b.mobileNavOpen){We(t,document.getElementById(`mobile-nav`),()=>Ye(!0));return}if(b.filterSheetOpen){We(t,document.getElementById(`filter-sheet`),()=>Qe(!0));return}if(b.openFilterDropdown&&t.key===`Escape`){let e=b.openFilterDropdown;b.openFilterDropdown=null,Ge(),document.querySelector(`.filter-dd-btn[data-dd-group="${e}"]`)?.focus();return}if(b.quickAddVariantProductId&&t.key===`Escape`){let e=b.quickAddVariantProductId;b.quickAddVariantProductId=null,Z({preserveFocus:!0}),document.querySelector(`.quick-add-btn[data-product-id="${e}"]`)?.focus();return}let n=t.target.closest(`.stack-tab`);if(n){let e=n.closest(`[data-tab-group]`);if(!e)return;let r=Array.from(e.querySelectorAll(`.stack-tab`)),i=r.indexOf(n),a=-1;t.key===`ArrowDown`?a=(i+1)%r.length:t.key===`ArrowUp`?a=(i-1+r.length)%r.length:t.key===`Home`?a=0:t.key===`End`&&(a=r.length-1),a>=0&&(t.preventDefault(),r[a].focus(),r[a].click());return}if(t.target.closest(`#quote-controls`)){t.key===`ArrowLeft`?(t.preventDefault(),document.querySelector(`[data-action="quote-prev"]`)?.click()):t.key===`ArrowRight`&&(t.preventDefault(),document.querySelector(`[data-action="quote-next"]`)?.click());return}let r=t.target.closest(`.venn-group`);if(r&&(t.key===`Enter`||t.key===` `)){t.preventDefault();let n=r.dataset.venn;b.activeVenn=b.activeVenn===n?null:n,document.querySelectorAll(`.venn-group`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.venn===b.activeVenn))});let i=document.getElementById(`venn-caption`);i&&(i.textContent=b.activeVenn?e.copy.vennCaptions[b.activeVenn]:e.copy.vennDefault)}}),document.addEventListener(`pointerover`,t=>{let n=t.target.closest(`.venn-group`);if(!n)return;let r=document.getElementById(`venn-caption`);r&&(r.textContent=e.copy.vennCaptions[n.dataset.venn]||e.copy.vennDefault)}),document.addEventListener(`pointerout`,t=>{if(!t.target.closest(`.venn-group`))return;let n=document.getElementById(`venn-caption`);n&&(n.textContent=b.activeVenn?e.copy.vennCaptions[b.activeVenn]:e.copy.vennDefault)}),document.addEventListener(`focusin`,t=>{let n=t.target.closest(`.venn-group`);if(!n)return;let r=document.getElementById(`venn-caption`);r&&(r.textContent=e.copy.vennCaptions[n.dataset.venn]||e.copy.vennDefault)}),document.addEventListener(`focusout`,t=>{if(!t.target.closest(`.venn-group`))return;let n=document.getElementById(`venn-caption`);n&&(n.textContent=b.activeVenn?e.copy.vennCaptions[b.activeVenn]:e.copy.vennDefault)}),window.addEventListener(`storage`,e=>{if(e.key===`nexa.cart.v1`){x(),U(!1),b.drawerOpen&&q();let e=A().path;(e===`/cart`||e.startsWith(`/checkout`))&&Z({preserveFocus:!0})}else e.key===`nexa.checkout.v1`&&C()}),document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href*="wa.me"]`);t&&r(`whatsapp_click`,{event_category:`engagement`,event_label:(t.textContent||``).trim()||t.getAttribute(`aria-label`)||`whatsapp`})}),window.addEventListener(`hashchange`,()=>{K(),Z(),window.location.hash,document.title}),n(),i(e.googleReviews),x(),C(),!window.location.hash)try{history.replaceState(null,``,`#/`)}catch{window.location.hash=`#/`}Z({preserveFocus:!0});