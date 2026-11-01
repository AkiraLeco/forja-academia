export function notFound(_req, res) {
  res.status(404).json({ ok: false, mensagem: 'Rota não encontrada.' });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, mensagem: 'JSON inválido.' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, mensagem: 'Requisição grande demais.' });
  }
  console.error(err);
  res.status(500).json({ ok: false, mensagem: 'Erro interno. Tente novamente em instantes.' });
}
