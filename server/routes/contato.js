import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { criarContato } from '../controllers/contatoController.js';
import { validarContato } from '../middlewares/validarContato.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, mensagem: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.' },
});

router.post('/', limiter, validarContato, criarContato);

export default router;
