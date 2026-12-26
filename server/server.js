import 'dotenv/config';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import contatoRoutes from './routes/contato.js';
import { notFound, errorHandler } from './middlewares/errors.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
const isProd = process.env.NODE_ENV === 'production';

app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https://images.unsplash.com'],
        frameSrc: ['https://www.google.com'],
        connectSrc: ["'self'"],
      },
    },
  }),
);
// Em produção, site e API ficam no mesmo endereço: outros sites só entram se estiverem em CLIENT_ORIGIN.
app.use(cors({ origin: process.env.CLIENT_ORIGIN || (isProd ? false : /^http:\/\/localhost:\d+$/) }));
app.use(express.json({ limit: '10kb' }));

app.get('/api/saude', (_req, res) => res.json({ ok: true, servico: 'forja-api' }));
app.use('/api/contato', contatoRoutes);
app.use('/api', notFound);

// Em produção, serve o build do React
const dist = path.resolve(__dirname, '../client/dist');
if (isProd && fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`API FORJA rodando em http://localhost:${PORT}`);
});
