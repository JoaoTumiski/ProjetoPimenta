import type { Agendamento } from "../agendamento/agendamento.schema";
import type { Atendimento } from "./atendimento.schema";
import { primeiraEtapa, proximaEtapa } from "./etapas";

/**
 * O que a equipe faz na linha do tempo: iniciar o atendimento de um
 * agendamento confirmado e avançar uma etapa por vez (ADR-0007, ADR-0017).
 * Funções puras: o app usa no protótipo e a API usa para gravar.
 */

export function iniciarAtendimento({
  id,
  agendamento,
  motorista,
  agora = new Date(),
}: {
  id: string;
  agendamento: Pick<Agendamento, "id" | "carroId" | "tipoAtendimento" | "status">;
  /** Quem da equipe busca o carro; só vale com busca. */
  motorista: string | null;
  agora?: Date;
}): Atendimento {
  if (agendamento.status !== "confirmado") {
    throw new Error("Só dá para iniciar um agendamento confirmado.");
  }
  const etapa = primeiraEtapa(agendamento.tipoAtendimento);
  return {
    id,
    agendamentoId: agendamento.id,
    carroId: agendamento.carroId,
    tipoAtendimento: agendamento.tipoAtendimento,
    etapaAtual: etapa,
    historico: [{ etapa, em: agora.toISOString() }],
    motorista: agendamento.tipoAtendimento === "com_busca" && motorista ? { nome: motorista } : null,
  };
}

/** Leva o atendimento para a próxima etapa do fluxo. Lança erro se já está na final. */
export function avancarAtendimento(atendimento: Atendimento, agora: Date = new Date()): Atendimento {
  const proxima = proximaEtapa(atendimento.tipoAtendimento, atendimento.etapaAtual);
  if (!proxima) {
    throw new Error("Esse atendimento já terminou.");
  }
  return {
    ...atendimento,
    etapaAtual: proxima,
    historico: [...atendimento.historico, { etapa: proxima, em: agora.toISOString() }],
  };
}
