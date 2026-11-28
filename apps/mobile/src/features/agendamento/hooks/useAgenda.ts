import { paraDataLocal, type NovoAgendamento } from "@pimenta/shared";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { chaves, fonteDeDados } from "../../../services";

/** Enquanto houver pedido pendente, olha de novo a cada tanto para ver se o lava-car respondeu. */
export const INTERVALO_PEDIDO_PENDENTE_MS = 5_000;
/** Com lavagem confirmada para hoje, olha de vez em quando se a equipe já começou. */
export const INTERVALO_LAVAGEM_DE_HOJE_MS = 10_000;

export function useAgendamentos() {
  return useQuery({
    queryKey: chaves.agendamentos,
    queryFn: () => fonteDeDados.agenda.listarAgendamentos(),
    refetchInterval: (consulta) => {
      const agendamentos = consulta.state.data ?? [];
      if (agendamentos.some((a) => a.status === "pendente")) return INTERVALO_PEDIDO_PENDENTE_MS;
      const hoje = paraDataLocal(new Date().toISOString());
      const esperandoComecar = agendamentos.some(
        (a) => a.status === "confirmado" && paraDataLocal(a.inicio) === hoje,
      );
      return esperandoComecar ? INTERVALO_LAVAGEM_DE_HOJE_MS : false;
    },
  });
}

/** Horários de um dia (AAAA-MM-DD). Não consulta enquanto não houver data. */
export function useHorarios(data: string | null) {
  return useQuery({
    queryKey: chaves.horarios(data ?? ""),
    queryFn: () => fonteDeDados.agenda.horariosDisponiveis(data!),
    enabled: data !== null,
  });
}

/** Cancela e libera a vaga do horário. */
export function useCancelarAgendamento() {
  const cliente = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => fonteDeDados.agenda.cancelar(id),
    onSuccess: (agendamento) => {
      void cliente.invalidateQueries({ queryKey: chaves.agendamentos });
      void cliente.invalidateQueries({ queryKey: chaves.horarios(paraDataLocal(agendamento.inicio)) });
    },
  });
}

/** Cria o agendamento e atualiza o que depende dele (lista e vagas do dia). */
export function useAgendar() {
  const cliente = useQueryClient();
  return useMutation({
    mutationFn: (novo: NovoAgendamento) => fonteDeDados.agenda.agendar(novo),
    onSuccess: (agendamento) => {
      void cliente.invalidateQueries({ queryKey: chaves.agendamentos });
      void cliente.invalidateQueries({ queryKey: chaves.horarios(paraDataLocal(agendamento.inicio)) });
    },
  });
}
