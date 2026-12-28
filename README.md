# FORJA

Site de academia em que a pessoa monta o plano na tela. **Academia fictícia**, feita como demonstração.

Cada anilha da barra é uma modalidade. A mensalidade aparece na hora, a grade mostra as aulas de cada dia, e a mensagem sai escrita para o WhatsApp. Não há servidor, login nem banco de dados.

## Como rodar

```bash
npm run dev   # abre a pasta public em um endereço local
npm test      # confere contas, grade e mensagem
```

## O que mudar em cada lugar

| Quero mudar | Arquivo |
| --- | --- |
| Modalidades, preços, horários e número do WhatsApp | `public/js/dados.js` |
| Textos, dúvidas e rodapé | `public/index.html` |
| Cores e fontes | começo de `public/css/site.css` |

Com o número do WhatsApp vazio, o site fica em modo demonstração: copia a mensagem, mas não envia.

A versão antiga, em React com servidor Express, continua no histórico do Git.
