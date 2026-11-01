import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ARQUIVO = path.resolve(__dirname, '../data/contatos.jsonl');

// Persistência simples em arquivo (demonstração). Em produção, troque por banco de dados
// ou integração com e-mail/CRM neste ponto.
export async function criarContato(req, res, next) {
  try {
    const registro = { id: Date.now().toString(36), recebidoEm: new Date().toISOString(), ...req.contato };
    await fs.mkdir(path.dirname(ARQUIVO), { recursive: true });
    await fs.appendFile(ARQUIVO, JSON.stringify(registro) + '\n', 'utf8');
    console.log(`Novo contato recebido: ${registro.id}`);
    res.status(201).json({
      ok: true,
      mensagem: 'Recebemos sua mensagem! Nossa equipe entrará em contato em breve.',
    });
  } catch (err) {
    next(err);
  }
}
