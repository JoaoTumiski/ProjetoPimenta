import type { Etapa, TipoAtendimento } from "@pimenta/shared";
import { useSyncExternalStore } from "react";

/**
 * Vistoria SIMULADA (ADR-0010 ainda não detalhado): só a logística, sem
 * câmera e sem salvar foto. Mostra em que momento a equipe fotografa o carro
 * e quais ângulos, para a demonstração. A versão de verdade (câmera, fotos
 * para o cliente, armazenamento) fica para depois.
 */

export type MomentoDaVistoria = "entrada" | "saida";

export const ANGULOS_DA_VISTORIA = ["Frente", "Traseira", "Lateral esquerda", "Lateral direita", "Painel"] as const;
export type Angulo = (typeof ANGULOS_DA_VISTORIA)[number];

export const ROTULOS_MOMENTO: Readonly<Record<MomentoDaVistoria, string>> = {
  entrada: "Vistoria de entrada",
  saida: "Vistoria de saída",
};

/**
 * Em que etapa a vistoria acontece: na entrada, quando o carro passa a ser
 * responsabilidade do lava-car; na saída, quando volta para o cliente.
 */
export function momentoDaVistoria(tipo: TipoAtendimento, etapa: Etapa): MomentoDaVistoria | null {
  if (tipo === "com_busca") {
    if (etapa === "chegamos_na_origem") return "entrada";
    if (etapa === "entregando") return "saida";
    return null;
  }
  if (etapa === "na_fila") return "entrada";
  if (etapa === "pronto") return "saida";
  return null;
}

// Guardado só na memória do app, por atendimento e momento.
const fotos = new Map<string, readonly Angulo[]>();
const ouvintes = new Set<() => void>();
const chave = (atendimentoId: string, momento: MomentoDaVistoria) => `${atendimentoId}:${momento}`;
const SEM_FOTOS: readonly Angulo[] = [];

export function marcarFotoTirada(atendimentoId: string, momento: MomentoDaVistoria, angulo: Angulo): void {
  const atuais = fotos.get(chave(atendimentoId, momento)) ?? SEM_FOTOS;
  if (atuais.includes(angulo)) return;
  fotos.set(chave(atendimentoId, momento), [...atuais, angulo]);
  ouvintes.forEach((avisar) => avisar());
}

export function fotosTiradas(atendimentoId: string, momento: MomentoDaVistoria): readonly Angulo[] {
  return fotos.get(chave(atendimentoId, momento)) ?? SEM_FOTOS;
}

/** Ângulos já "fotografados" naquele momento; a tela se atualiza quando muda. */
export function useFotosTiradas(atendimentoId: string, momento: MomentoDaVistoria): readonly Angulo[] {
  return useSyncExternalStore(
    (avisar) => {
      ouvintes.add(avisar);
      return () => ouvintes.delete(avisar);
    },
    () => fotosTiradas(atendimentoId, momento),
  );
}
