import type { HealthRepository } from "./health.repository";
import type { ResultadoHealth, StatusDependencia } from "./health.types";

export function criarHealthService(
  repository: Pick<HealthRepository, "pingBanco">,
  aoFalhar: (erro: unknown) => void = () => {},
) {
  return {
    async verificar(): Promise<ResultadoHealth> {
      let banco: StatusDependencia = "ok";
      try {
        await repository.pingBanco();
      } catch (erro) {
        banco = "erro";
        aoFalhar(erro);
      }
      return {
        status: banco === "ok" ? "ok" : "degradado",
        banco,
        verificadoEm: new Date().toISOString(),
      };
    },
  };
}

export type HealthService = ReturnType<typeof criarHealthService>;
