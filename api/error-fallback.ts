export default function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Vary', 'Accept, Accept-Encoding');

  const errorPayload = {
    error: {
      code: "NOT_FOUND",
      message: `O endpoint de API ${req.method || 'GET'} ${req.url || '/api/unknown'} não foi encontrado.`,
      hint: "Consulte a especificação OpenAPI em /openapi.json ou a documentação em /docs para conhecer os endpoints suportados.",
      status: 404
    }
  };

  if (typeof res.status === 'function') {
    res.status(404).json(errorPayload);
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify(errorPayload));
  }
}
