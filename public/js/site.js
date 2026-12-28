import { ACADEMIA, MODALIDADES, COMECA_COM, DIAS } from "./dados.js";
import { reais, total, hora, modalidade, mensagem, link } from "./conta.js";

const $ = (s) => document.querySelector(s);
const calmo = matchMedia("(prefers-reduced-motion: reduce)");
let ids = [...COMECA_COM], dia = new Date().getDay(), aula = null;

/* ---- Barra: a primeira escolhida fica encostada na trava ---- */
const anilhas = $("#anilhas");
function anilha(m) {
  const el = document.createElement("div");
  el.className = "anilha"; el.dataset.id = m.id;
  el.style.cssText = `--cor:${m.cor};--letra:${m.letra};--altura:${m.altura}`;
  el.innerHTML = `<span>${m.nome}</span>`;
  return el;
}
function desenharBarra(animar) {
  const antes = new Map([...anilhas.children].map((e) => [e.dataset.id, e.getBoundingClientRect().left]));
  anilhas.replaceChildren(...ids.map((id) => anilha(modalidade(id))));
  if (!animar || calmo.matches) return;
  for (const e of anilhas.children) {
    const x = e.getBoundingClientRect().left, de = antes.has(e.dataset.id) ? antes.get(e.dataset.id) - x : -x - e.offsetWidth;
    if (de) e.animate([{ transform: `translateX(${de}px)` }, { transform: "none" }], { duration: antes.has(e.dataset.id) ? 220 : 340, easing: "cubic-bezier(.2,.8,.25,1)" });
  }
}

/* ---- Escolha e total ---- */
$("#opcoes").innerHTML = MODALIDADES.map((m) => `<button type="button" data-id="${m.id}" style="--cor:${m.cor};--letra:${m.letra}"><i></i><span>${m.nome}</span><b>${reais(m.preco)}</b></button>`).join("");
function atualizar(animar) {
  for (const b of $("#opcoes").children) b.setAttribute("aria-pressed", ids.includes(b.dataset.id));
  $("#total").textContent = ids.length ? reais(total(ids)) : "Barra vazia";
  $("#totalNota").textContent = ids.length ? "por mês" : "escolha uma anilha";
  $("#comecar").disabled = !ids.length;
  desenharBarra(animar); desenharDia();
}
$("#opcoes").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const id = b.dataset.id;
  ids = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  atualizar(true);
});

/* ---- Horários ---- */
const ORDEM = [1, 2, 3, 4, 5, 6, 0];
$("#dias").innerHTML = ORDEM.map((d) => `<button type="button" data-dia="${d}" aria-label="${DIAS[d].nome}">${DIAS[d].curto}</button>`).join("");
$("#dias").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { dia = +b.dataset.dia; desenharDia(); } });
function desenharDia() {
  for (const b of $("#dias").children) b.setAttribute("aria-pressed", +b.dataset.dia === dia);
  const d = DIAS[dia];
  $("#aberto").textContent = `Musculação aberta das ${hora(d.abre)} às ${hora(d.fecha)}`;
  $("#aulas").innerHTML = d.aulas.map(([h, id, min]) => {
    const m = modalidade(id);
    return `<li style="--cor:${m.cor}"><time>${hora(h)}</time><div><strong>${m.nome}</strong><span>${min} minutos${ids.includes(id) ? ", no seu plano" : ""}</span></div><button type="button" data-id="${id}" data-hora="${h}" aria-label="Aula grátis de ${m.nome}, ${d.nome.toLowerCase()} às ${hora(h)}">Aula grátis</button></li>`;
  }).join("");
}
$("#aulas").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  aula = { id: b.dataset.id, dia, hora: b.dataset.hora }; abrir();
});

/* ---- Mensagem ---- */
const janela = $("#janela"), nome = $("#nome");
const escrever = () => { $("#texto").textContent = mensagem({ ids, aula, nome: nome.value }); };
function abrir() { $("#nota").textContent = ""; $("#erro").textContent = ""; escrever(); janela.showModal(); }
$("#comecar").addEventListener("click", () => { aula = null; abrir(); });
nome.addEventListener("input", () => { $("#erro").textContent = ""; nome.removeAttribute("aria-invalid"); escrever(); });
nome.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#enviar").click(); } });
janela.addEventListener("click", (e) => { if (e.target === janela) janela.close(); });
if (!ACADEMIA.whatsapp) $("#enviar").textContent = "Copiar mensagem";
$("#enviar").addEventListener("click", async () => {
  if (nome.value.trim().length < 2) { $("#erro").textContent = "Escreva seu nome para a academia saber quem é."; nome.setAttribute("aria-invalid", "true"); nome.focus(); return; }
  const texto = $("#texto").textContent;
  if (ACADEMIA.whatsapp) { window.open(link(ACADEMIA.whatsapp, texto), "_blank", "noopener"); return; }
  let ok = true; try { await navigator.clipboard.writeText(texto); } catch { ok = false; }
  $("#nota").textContent = (ok ? "Mensagem copiada. " : "") + "No site de verdade, este botão abre o WhatsApp da academia com o texto pronto.";
});

atualizar(false);
