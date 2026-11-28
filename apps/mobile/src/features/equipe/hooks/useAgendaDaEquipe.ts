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

/** Começar ou avançar muda a agenda e a linha do tempo que o cliente acompanha. */
function useAoMexerNoAtendimento() {
  const cliente = useQueryClient();
  return (atendimentoId: string | undefined) => {
    void cliente.invalidateQueries({ queryKey: chaves.agendaDaEquipe });
    void cliente.invalidateQueries({ queryKey: chaves.agendamentos });
    if (atendimentoId) void cliente.invalidateQueries({ queryKey: chaves.atendimento(atendimentoId) });
  };
}

export function useIniciarAtendimento() {
  const aoMexer = useAoMexerNoAtendimento();
  return useMutation({
    mutationFn: (agendamentoId: string) => fonteDeDados.equipe.iniciar(agendamentoId),
    onSettled: (atendimento) => aoMexer(atendimento?.id),
  });
}

export function useAvancarEtapa() {
  const aoMexer = useAoMexerNoAtendimento();
  return useMutation({
    mutationFn: (atendimentoId: string) => fonteDeDados.equipe.avancarEtapa(atendimentoId),
    onSettled: (_, __, atendimentoId) => aoMexer(atendimentoId),
  });
}
