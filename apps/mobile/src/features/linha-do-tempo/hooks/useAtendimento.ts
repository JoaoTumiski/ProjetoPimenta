import { ehEtapaFinal } from "@pimenta/shared";
import { useQuery } from "@tanstack/react-query";
import { chaves, fonteDeDados } from "../../../services";

/** Intervalo da consulta periódica da linha do tempo (polling + push, ADR-0022). */
export const INTERVALO_ATUALIZACAO_MS = 3_000;

/**
 * Atendimento com a linha do tempo. Consulta de novo a cada poucos segundos
 * enquanto o atendimento não chegou à etapa final; depois para.
 */
export function useAtendimento(id: string | null) {
  return useQuery({
    queryKey: chaves.atendimento(id ?? ""),
    queryFn: () => fonteDeDados.atendimentos.buscar(id!),
    enabled: id !== null,
    staleTime: 0,
    refetchInterval: (consulta) => {
      const atendimento = consulta.state.data;
      if (atendimento && ehEtapaFinal(atendimento.tipoAtendimento, atendimento.etapaAtual)) {
        return false;
      }
      return INTERVALO_ATUALIZACAO_MS;
    },
  });
}
