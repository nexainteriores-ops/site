export default function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Vary', 'Accept, Accept-Encoding');
  res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');

  const collections = {
    categories: [
      {
        id: "sofas",
        name: "Sofás de Alto Padrão",
        description: "Sofás modulares e living com acabamento em linhos nobres e couros legítimos.",
        styleHighlights: ["Linho Europeu", "Madeira Maciça Certificada", "Design Assinado"]
      },
      {
        id: "poltronas",
        name: "Poltronas de Design",
        description: "Poltronas de desenho autoral, alta costura e marcenaria refinada.",
        styleHighlights: ["Formas Orgânicas", "Ergonomia Escultural", "Edições Limitadas"]
      },
      {
        id: "salas-de-jantar",
        name: "Salas de Jantar de Luxo",
        description: "Mesas imponentes em mármores exóticos e lâminas nobres de madeira com cadeiras exclusivas.",
        styleHighlights: ["Tampos em Mármore", "Lâminas Naturais", "Conforto em Festas"]
      },
      {
        id: "decoracao",
        name: "Objetos de Decoração Exclusivos",
        description: "Vasos de murano, esculturas, adornos e iluminação decorativa selecionados em feiras de design.",
        styleHighlights: ["Vidro Murano", "Esculturas Autorais", "Peças Únicas"]
      }
    ]
  };

  if (typeof res.status === 'function') {
    res.status(200).json(collections);
  } else {
    res.statusCode = 200;
    res.end(JSON.stringify(collections));
  }
}
