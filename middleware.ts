export const config = {
  matcher: ['/', '/about', '/contact', '/privacy', '/docs']
};

const markdownPages: Record<string, string> = {
  "/": `# Nexa Interiores | Móveis de Luxo e Curadoria Gratuita em Ribeirão Preto

Bem-vindo à **Nexa Interiores** (https://nexainteriores.com.br), referência em mobiliário exclusivo de alto padrão em Ribeirão Preto e no interior de São Paulo.

O diferencial inegociável da marca é trazer:
> *"Mobiliário exclusivo direto das maiores e mais recentes feiras de design para a sua casa."*

## Principais Coleções
- **Sofás de Alto Padrão:** Sofás modulares e sob medida com tecidos nobres (linhos europeus, couros naturais e boucle).
- **Poltronas de Design:** Desenho autoral e ergonomia escultórica.
- **Salas de Jantar de Luxo:** Mesas em mármores exóticos e madeiras nobres acompanhadas de cadeiras assinadas.
- **Objetos de Decoração Exclusivos:** Muranos, esculturas e luminárias esculturais.

## Serviço Exclusivo: Curadoria de Interiores Gratuita
A Nexa não apenas vende móveis. Oferecemos **Curadoria de Interiores Gratuita** para clientes e arquitetos parceiros. Nossos especialistas auxiliam no dimensionamento, combinação de tecidos e harmonização estética dos ambientes sem custos de projeto.

Para agendar sua curadoria gratuita, entre em contato via WhatsApp: [+55 (16) 99790-8686](https://wa.me/5516997908686).

## Showroom e Canais Oficiais (NAP)
- **Endereço:** Av. Norma Valério Corrêa, 316 - Jardim Botânico, Ribeirão Preto - SP, CEP: 14021-614
- **Telefone / WhatsApp:** +55 (16) 99790-8686
- **E-mail:** contato@nexainteriores.com.br
- **Horário de Funcionamento:** Seg-Sex: 09:00 às 19:00 | Sáb: 09:00 às 13:00
- **Instagram:** https://instagram.com/nexainteriores

## Recursos para Agentes e Desenvolvedores
- Especificação OpenAPI (JSON): https://nexainteriores.com.br/openapi.json
- Especificação OpenAPI (YAML): https://nexainteriores.com.br/openapi.yaml
- Documentação da API: https://nexainteriores.com.br/docs
- Guia para LLMs: https://nexainteriores.com.br/llms.txt
- Instruções para Agentes: https://nexainteriores.com.br/agent-instructions.txt
- Mapa do Site: https://nexainteriores.com.br/sitemap.xml
`,
  "/about": `# Sobre a Nexa Interiores

A **Nexa Interiores** foi concebida para atender lares de alto padrão que buscam autenticidade, excelência em marcenaria e curadoria apurada de peças exclusivas em Ribeirão Preto e no Estado de São Paulo.

## Nosso Propósito
Trazer para nossos clientes mobiliário exclusivo diretamente das mais conceituadas feiras internacionais e nacionais de design, garantindo exclusividade estética e sofisticação duradoura.

## Diferenciais
1. **Curadoria de Interiores Gratuita:** Auxílio técnico com arquitetos e especialistas de interiores para dimensionamento e harmonia de ambientes sem honorários adicionais.
2. **Exclusividade e Matérias-Primas Nobres:** Mármores selecionados, lâminas nobres de madeira natural, couros legítimos e tecidos de alta costura.
3. **Parceria com Escritórios de Arquitetura:** Suporte completo em detalhamento, amostras físicas de acabamentos e blocos 3D.

## Localização e Atendimento
- **Showroom:** Av. Norma Valério Corrêa, 316 - Jardim Botânico, Ribeirão Preto - SP, 14021-614.
- **WhatsApp:** [+55 16 99790-8686](https://wa.me/5516997908686)
- **E-mail:** contato@nexainteriores.com.br
`,
  "/contact": `# Contato e Showroom - Nexa Interiores

Canais oficiais de atendimento da Nexa Interiores em Ribeirão Preto:

## Showroom Físico
- **Endereço:** Av. Norma Valério Corrêa, 316 - Jardim Botânico, Ribeirão Preto - SP, CEP: 14021-614
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Avenida+Norma+Valério+Corrêa+316+Ribeirão+Preto+SP

## Atendimento Remoto e Agendamentos
- **WhatsApp Oficial:** [+55 (16) 99790-8686](https://wa.me/5516997908686)
- **Telefone:** +55 (16) 99790-8686
- **E-mail:** contato@nexainteriores.com.br
- **Instagram:** https://instagram.com/nexainteriores

## Horário de Funcionamento
- **Segunda a Sexta-feira:** 09:00 às 19:00
- **Sábados:** 09:00 às 13:00
- **Domingos e Feriados:** Fechado (Atendimento sob agendamento prévio via WhatsApp)
`,
  "/privacy": `# Política de Privacidade e Proteção de Dados (LGPD) - Nexa Interiores

A Nexa Interiores respeita a sua privacidade e cumpre integralmente as disposições da Lei Geral de Proteção de Dados Pessoais (LGPD - Lei Federal nº 13.709/2018).

## 1. Controlador dos Dados
Nexa Interiores, sediada na Av. Norma Valério Corrêa, 316 - Jardim Botânico, Ribeirão Preto - SP. Contato DPO: contato@nexainteriores.com.br.

## 2. Dados Coletados
- **Contato e Curadoria:** Nome, telefone (WhatsApp), e-mail e preferências de decoração para agendamento de curadoria gratuita (Base Legal: Art. 7º, V da LGPD).
- **Dados de Navegação:** Métricas técnicas e cookies necessários para desempenho do website (Base Legal: Art. 7º, IX da LGPD).

## 3. Direitos do Titular
Conforme Artigo 18 da LGPD, o titular tem direito de confirmação, acesso, retificação, eliminação, portabilidade e revogação de consentimento através do e-mail contato@nexainteriores.com.br.
`,
  "/docs": `# Nexa Interiores Developer API & Agent Portal

Portal de documentação de endpoints e ferramentas para integração de inteligência artificial e agentes autônomos.

## Endpoints Principais
- \`GET /api/store-info\`: Retorna dados cadastrais oficiais da loja (NAP), showroom e horários.
- \`GET /api/collections\`: Retorna as categorias de produtos trabalhadas.
- \`POST /api/curation/request\`: Solicita agendamento de Curadoria de Interiores Gratuita.
- \`POST /api/analyze\`: Analisa geometria e detecta móveis em foto de ambiente.
- \`POST /api/generate\`: Substitui móveis em imagem de ambiente (Virtual Staging / Inpainting).
- \`POST /api/generate-video\`: Gera vídeo cinematográfico 3D com móvel Nexa.

## Especificação OpenAPI
- JSON: https://nexainteriores.com.br/openapi.json
- YAML: https://nexainteriores.com.br/openapi.yaml
- LLM Guidelines: https://nexainteriores.com.br/llms.txt
- Agent Directives: https://nexainteriores.com.br/agent-instructions.txt

## Tratamento Padronizado de Erros
Todas as rotas de API respondem erros em JSON com code, message, hint e status.
`
};

export default function middleware(request: Request) {
  const accept = request.headers.get('accept') || '';
  if (accept.includes('text/markdown')) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/$/, '') || '/';
    const content = markdownPages[pathname];
    if (content) {
      return new Response(content, {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          'Vary': 'Accept, Accept-Encoding',
          'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400'
        }
      });
    }
  }
}
