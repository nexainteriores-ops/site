export default function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Vary', 'Accept, Accept-Encoding');

  if (req.method !== 'POST') {
    const errorResponse = {
      error: {
        code: "METHOD_NOT_ALLOWED",
        message: `Método ${req.method} não é suportado nesta rota. Utilize POST.`,
        hint: "Envie requisições POST com cabeçalho Content-Type: application/json.",
        status: 405
      }
    };
    if (typeof res.status === 'function') {
      return res.status(405).json(errorResponse);
    } else {
      res.statusCode = 405;
      return res.end(JSON.stringify(errorResponse));
    }
  }

  const { customerName, customerPhone, city, roomType } = req.body || {};
  if (!customerName || !customerPhone) {
    const errorResponse = {
      error: {
        code: "BAD_REQUEST",
        message: "Os campos 'customerName' e 'customerPhone' são obrigatórios.",
        hint: "Forneça o nome completo e o número de telefone com DDD para contato.",
        status: 400
      }
    };
    if (typeof res.status === 'function') {
      return res.status(400).json(errorResponse);
    } else {
      res.statusCode = 400;
      return res.end(JSON.stringify(errorResponse));
    }
  }

  const responsePayload = {
    status: "success",
    message: `Solicitação de curadoria gratuita recebida com sucesso para ${customerName}.`,
    whatsappDirectLink: `https://wa.me/5516997908686?text=${encodeURIComponent(
      `Olá! Meu nome é ${customerName}. Gostaria de agendar minha Curadoria de Interiores Gratuita${
        roomType ? ` para o ambiente: ${roomType}` : ''
      }${city ? ` em ${city}` : ''}.`
    )}`
  };

  if (typeof res.status === 'function') {
    res.status(200).json(responsePayload);
  } else {
    res.statusCode = 200;
    res.end(JSON.stringify(responsePayload));
  }
}
