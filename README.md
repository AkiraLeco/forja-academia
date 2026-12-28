# FORJA Academia – Site institucional

**No ar:** https://forja-academia-beta.vercel.app

Site institucional/landing page de alta conversão para uma academia fictícia (projeto de portfólio).

**Stack:** Node.js · React 18 · Vite · Express · Framer Motion · React Router · React Icons · CSS3

## Executar localmente

Requer Node.js 18+.

```bash
npm install          # instala client e server (npm workspaces)
cp .env.example .env # já existe um .env de desenvolvimento
npm run dev          # API em :3001 + site em http://localhost:5173
```

### Produção

```bash
npm run build                          # gera client/dist
NODE_ENV=production npm start          # Express serve a API e o build em :3001
```

## Estrutura

```
client/
  src/
    components/   Hero, About, Structure, Modalities, Plans, Team,
                  Testimonials, Gallery, Contact, Header, Footer, ...
    pages/        Home, Privacidade, NotFound
    data/         content.js  ← textos, preços, contatos e imagens editáveis
    hooks/        useCountUp, usePerView
    styles/       base.css, layout.css, sections.css
server/
  routes/ controllers/ middlewares/ server.js
```

## Personalização

Tudo que é conteúdo fica em [client/src/data/content.js](client/src/data/content.js):
nome, telefone, **número do WhatsApp** (`academia.whatsapp`), e-mail, endereço, mapa, horários,
planos e preços, equipe, depoimentos e galeria.

> **Conteúdo demonstrativo:** preços, depoimentos, equipe, estatísticas, endereço e contatos são fictícios
> e estão sinalizados como tal no site. Substitua antes de publicar. As fotos vêm do Unsplash.

## API

`POST /api/contato` — corpo JSON:

| Campo      | Regra                                                         |
|------------|---------------------------------------------------------------|
| `nome`     | 3 a 100 caracteres                                            |
| `email`    | e-mail válido                                                 |
| `telefone` | 10 a 13 dígitos (com DDD)                                     |
| `objetivo` | um dos valores da lista (Emagrecimento, Hipertrofia, ...)     |
| `mensagem` | 10 a 1000 caracteres                                          |

Respostas: `201 { ok, mensagem }`, `422 { ok:false, erros:{campo:msg} }`, `429` (rate limit: 10 req/15 min por IP), `400/413/500` com JSON.

Os contatos são gravados em `server/data/contatos.jsonl` (demonstração). Para produção, troque o corpo de
[contatoController.js](server/controllers/contatoController.js) por envio de e-mail, CRM ou banco de dados.

Segurança: `helmet` (com CSP), `cors`, limite de payload (10 kb), rate limit, sanitização básica e variáveis em `.env` (nenhuma credencial no frontend).

`GET /api/saude` — verificação de status.

## Recursos

Header fixo com blur e menu hambúrguer animado · hero com animações · contadores animados · cards com hover ·
carrossel de depoimentos (autoplay, setas, pontos, responsivo) · galeria com lightbox (teclado: Esc/←/→) ·
formulário com máscara, validação no cliente e no servidor e estados de carregamento/sucesso/erro ·
botão flutuante de WhatsApp · SEO básico + JSON-LD · `prefers-reduced-motion` respeitado · acessibilidade (skip link, foco visível, ARIA).
