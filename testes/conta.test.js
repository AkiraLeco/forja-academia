import test from "node:test";
import assert from "node:assert/strict";
import { total, mensagem, link, hora } from "../public/js/conta.js";
import { MODALIDADES, DIAS, COMECA_COM } from "../public/js/dados.js";

test("soma o plano e ignora repetido ou inexistente", () => {
  assert.equal(total(["musculacao", "funcional"]), 139);
  assert.equal(total(["musculacao", "musculacao", "nada"]), 99);
  assert.equal(total([]), 0);
});
test("a mensagem leva plano, valor e aula grátis", () => {
  const m = mensagem({ ids: ["musculacao", "luta"], aula: { id: "luta", dia: 2, hora: "19:30" }, nome: "  Ana   Lima " });
  assert.match(m, /Sou Ana Lima/);
  assert.match(m, /Musculação e Muay thai, R\$\u00a0144 por mês/);
  assert.match(m, /terça às 19h30/);
});
test("texto com símbolos não quebra o link", () => {
  const u = new URL(link("5511900000000", mensagem({ ids: [], aula: null, nome: "<script>&#" })));
  assert.match(u.searchParams.get("text"), /<script>&#/);
});
test("a grade só usa modalidades que existem e cabe no horário", () => {
  assert.equal(DIAS.length, 7);
  for (const d of DIAS) for (const [h, id, min] of d.aulas) {
    assert.ok(MODALIDADES.some((m) => m.id === id), id);
    const [a, b] = h.split(":").map(Number), [c, e] = d.fecha.split(":").map(Number);
    assert.ok(h >= d.abre && a * 60 + b + min <= c * 60 + e, `${d.nome} ${h}`);
  }
  assert.ok(COMECA_COM.every((id) => MODALIDADES.some((m) => m.id === id)));
  assert.equal(hora("18:00"), "18h");
  assert.equal(hora("06:30"), "6h30");
});
