// Contas e textos, sem mexer na tela. É o que os testes conferem.
import { MODALIDADES, DIAS } from "./dados.js";

export const reais = (n) => "R$\u00a0" + n.toLocaleString("pt-BR");
export const modalidade = (id) => MODALIDADES.find((m) => m.id === id);
// Ignora o que não existe e não conta a mesma modalidade duas vezes.
export const escolhidas = (ids) => MODALIDADES.filter((m) => ids.includes(m.id));
export const total = (ids) => escolhidas(ids).reduce((s, m) => s + m.preco, 0);
export const hora = (h) => h.replace(/^0/, "").replace(":00", "h").replace(":", "h");

const lista = (nomes) => (nomes.length < 2 ? nomes.join("") : nomes.slice(0, -1).join(", ") + " e " + nomes.at(-1));

export function mensagem({ ids, aula, nome }) {
  const plano = escolhidas(ids), quem = nome.trim().replace(/\s+/g, " ");
  const linhas = [`Oi! Sou ${quem || "[seu nome]"} e quero começar na FORJA.`];
  if (plano.length) linhas.push(`Plano: ${lista(plano.map((m) => m.nome))}, ${reais(total(ids))} por mês.`);
  if (aula) linhas.push(`Quero fazer a aula grátis de ${modalidade(aula.id).nome}, ${DIAS[aula.dia].nome.toLowerCase()} às ${hora(aula.hora)}.`);
  else linhas.push("Qual é o melhor dia para eu conhecer a academia?");
  return linhas.join("\n");
}

export const link = (numero, texto) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
