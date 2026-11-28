import { useQuery } from "@tanstack/react-query";
import { chaves, fonteDeDados } from "../../../services";

/** Catálogo de serviços do lava-car (ADR-0026). */
export function useServicos() {
  return useQuery({ queryKey: chaves.servicos, queryFn: () => fonteDeDados.servicos.listar() });
}
