import type { NovoCarro } from "@pimenta/shared";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { chaves, fonteDeDados } from "../../../services";

export function useCarros() {
  return useQuery({ queryKey: chaves.carros, queryFn: () => fonteDeDados.carros.listar() });
}

export function useAdicionarCarro() {
  const clienteDeConsultas = useQueryClient();
  return useMutation({
    mutationFn: (novo: NovoCarro) => fonteDeDados.carros.adicionar(novo),
    onSuccess: () => clienteDeConsultas.invalidateQueries({ queryKey: chaves.carros }),
  });
}
