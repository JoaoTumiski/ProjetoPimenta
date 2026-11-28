/**
 * Formatação de datas para exibir ao cliente, em português e no fuso de quem
 * chama. Usado pelo app e pela web, para os textos saírem iguais.
 */

import type { Endereco } from "./schemas";

const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** "14:05" */
export function formatarHora(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

/** "Hoje", "Amanhã" ou "sáb, 30 de nov". */
export function formatarDia(iso: string, agora: Date = new Date()): string {
  const d = new Date(iso);
  const diferenca = Math.round((inicioDoDia(d) - inicioDoDia(agora)) / 86_400_000);
  if (diferenca === 0) return "Hoje";
  if (diferenca === 1) return "Amanhã";
  if (diferenca === -1) return "Ontem";
  return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`;
}

/** "Amanhã, 10:00" ou "sáb, 30 de nov, 10:00". */
export function formatarDiaEHora(iso: string, agora: Date = new Date()): string {
  return `${formatarDia(iso, agora)}, ${formatarHora(iso)}`;
}

/** "30 de nov", a partir de uma data sem hora (AAAA-MM-DD), sem passar pelo UTC. */
export function formatarData(data: string): string {
  const [, mes, dia] = data.split("-").map(Number) as [number, number, number];
  return `${dia} de ${MESES[mes - 1]}`;
}

/** "Rua das Flores, 120 · Ap. 12 · Centro" (sem a cidade, que é a do lava-car). */
export function formatarEndereco(endereco: Pick<Endereco, "logradouro" | "numero" | "complemento" | "bairro">): string {
  return [`${endereco.logradouro.trim()}, ${endereco.numero.trim()}`, endereco.complemento?.trim(), endereco.bairro.trim()]
    .filter(Boolean)
    .join(" · ");
}

function inicioDoDia(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}
