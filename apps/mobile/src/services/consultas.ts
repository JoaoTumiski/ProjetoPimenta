import { QueryClient } from "@tanstack/react-query";

/** Chaves das consultas do TanStack Query, num lugar só para invalidar sem erro de digitação. */
export const chaves = {
  carros: ["carros"] as const,
  servicos: ["servicos"] as const,
  agendamentos: ["agendamentos"] as const,
  agendaDaEquipe: ["agenda-da-equipe"] as const,
  horarios: (data: string) => ["horarios", data] as const,
  atendimento: (id: string) => ["atendimento", id] as const,
};

export function criarClienteDeConsultas(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Dados de cadastro mudam pouco; a linha do tempo define o próprio intervalo.
        staleTime: 30_000,
        retry: 1,
      },
    },
  });
}
