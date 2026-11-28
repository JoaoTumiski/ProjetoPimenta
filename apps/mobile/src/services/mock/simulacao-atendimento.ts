import { FLUXOS, type Agendamento, type Atendimento } from "@pimenta/shared";

/**
 * Simula a linha do tempo andando sozinha: a cada INTERVALO_MS o atendimento
 * passa para a próxima etapa, até a final. Só existe no protótipo; na versão
 * real quem avança é a equipe do lava-car pelo app (ADR-0007).
 */

export const INTERVALO_MS = 8_000;

/**
 * Início de cada atendimento simulado (um por lava-car). Começa na primeira
 * consulta, para a demonstração não "andar" antes de o cliente ver.
 */
const inicioPorAtendimento = new Map<string, number>();

/** Volta as simulações para a primeira etapa (útil para demonstrar de novo). */
export function reiniciarSimulacao(): void {
  inicioPorAtendimento.clear();
}

export function simularAtendimento(id: string, agendamento: Agendamento, agora = Date.now()): Atendimento {
  const fluxo = FLUXOS[agendamento.tipoAtendimento];
  const inicio = inicioPorAtendimento.get(id) ?? agora;
  inicioPorAtendimento.set(id, inicio);
  const passos = Math.floor(Math.max(0, agora - inicio) / INTERVALO_MS);
  const quantidade = Math.min(passos + 1, fluxo.length);

  const historico = fluxo.slice(0, quantidade).map((etapa, i) => ({
    etapa,
    em: new Date(inicio + i * INTERVALO_MS).toISOString(),
  }));

  return {
    id,
    agendamentoId: agendamento.id,
    carroId: agendamento.carroId,
    tipoAtendimento: agendamento.tipoAtendimento,
    etapaAtual: historico[historico.length - 1]!.etapa,
    historico,
    motorista: agendamento.tipoAtendimento === "com_busca" ? { nome: "Carlos" } : null,
  };
}
