export const OBJETIVOS = [
  'Emagrecimento',
  'Hipertrofia',
  'Condicionamento físico',
  'Saúde e qualidade de vida',
  'Reabilitação',
  'Outro',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const limpar = (v) => (typeof v === 'string' ? v.replace(/[<>]/g, '').trim() : '');

export function validarContato(req, res, next) {
  const body = req.body || {};
  const dados = {
    nome: limpar(body.nome),
    email: limpar(body.email).toLowerCase(),
    telefone: limpar(body.telefone),
    objetivo: limpar(body.objetivo),
    mensagem: limpar(body.mensagem),
  };
  const erros = {};

  if (dados.nome.length < 3 || dados.nome.length > 100) erros.nome = 'Informe seu nome completo.';
  if (!EMAIL_RE.test(dados.email) || dados.email.length > 120) erros.email = 'Informe um e-mail válido.';
  const digitos = dados.telefone.replace(/\D/g, '');
  if (digitos.length < 10 || digitos.length > 13) erros.telefone = 'Informe um telefone com DDD.';
  if (!OBJETIVOS.includes(dados.objetivo)) erros.objetivo = 'Selecione um objetivo.';
  if (dados.mensagem.length < 10 || dados.mensagem.length > 1000)
    erros.mensagem = 'Escreva uma mensagem entre 10 e 1000 caracteres.';

  if (Object.keys(erros).length) {
    return res.status(422).json({ ok: false, mensagem: 'Corrija os campos destacados.', erros });
  }

  req.contato = dados;
  next();
}
