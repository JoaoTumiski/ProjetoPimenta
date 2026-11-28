import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { chaves, fonteDeDados } from "../../../services";

/** Pedidos novos chegam a qualquer hora: a agenda da equipe se atualiza sozinha. */
export const INTERVALO_AGENDA_DA_EQUIPE_MS = 10_000;

/** Agendamentos de todos os clientes do lava-car, com cliente e carro (ADR-0031). */
export function useAgendaDaEquipe() {
  return useQuery({
    queryKey: chaves.agendaDaEquipe,
    queryFn: () => fonteDeDados.equipe.listarAgenda(),
    refetchInterval: INTERVALO_AGENDA_DA_EQUIPE_MS,
  });
}

/** Depois de responder, a agenda e as vagas mudam (recusar libera a vaga). */
function useAoResponder() {
  const cliente = useQueryClient();
  return () => {
    void cliente.invalidateQueries({ queryKey: chaves.agendaDaEquipe });
    void cliente.invalidateQueries({ queryKey: chaves.agendamentos });
    void cliente.invalidateQueries({ queryKey: ["horarios"] });
  };
}

export function useConfirmarPedido() {
  const aoResponder = useAoResponder();
  return useMutation({
    mutationFn: (agendamentoId: string) => fonteDeDados.equipe.confirmar(agendamentoId),
    onSettled: aoResponder,
  });
}

export function useRecusarPedido() {
  const aoResponder = useAoResponder();
  return useMutation({
    mutationFn: ({ agendamentoId, motivo }: { agendamentoId: string; motivo: string }) =>
      fonteDeDados.equipe.recusar(agendamentoId, motivo),
    onSettled: aoResponder,
  });
}
