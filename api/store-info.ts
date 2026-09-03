export default function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Vary', 'Accept, Accept-Encoding');
  res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');

  const storeInfo = {
    name: "Nexa Interiores",
    brand: "Mobiliário de Alto Padrão e Curadoria Gratuita",
    address: {
      street: "Av. Norma Valério Corrêa",
      number: "316",
      neighborhood: "Jardim Botânico",
      city: "Ribeirão Preto",
      state: "SP",
      postalCode: "14021-614",
      country: "Brasil"
    },
    phone: "+5516997908686",
    email: "contato@nexainteriores.com.br",
    whatsappUrl: "https://wa.me/5516997908686",
    openingHours: {
      weekdays: "09:00 - 19:00",
      saturday: "09:00 - 13:00",
      sunday: "Fechado (Atendimento sob agendamento)"
    },
    coordinates: {
      latitude: -21.215317,
      longitude: -47.803685
    }
  };

  if (typeof res.status === 'function') {
    res.status(200).json(storeInfo);
  } else {
    res.statusCode = 200;
    res.end(JSON.stringify(storeInfo));
  }
}
