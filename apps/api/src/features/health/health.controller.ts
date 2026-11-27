import type { FastifyReply, FastifyRequest } from "fastify";
import type { HealthService } from "./health.service";

export function criarHealthController(service: HealthService) {
  return {
    async verificar(_request: FastifyRequest, reply: FastifyReply) {
      const resultado = await service.verificar();
      // 503 avisa monitores e balanceadores que a API não está saudável.
      return reply.code(resultado.status === "ok" ? 200 : 503).send(resultado);
    },
  };
}
