import Fastify, { type FastifyServerOptions } from "fastify";
import type { Banco } from "./config/database";
import { healthRoutes } from "./features/health/health.routes";

export interface OpcoesApp {
  banco: Banco;
  logger?: FastifyServerOptions["logger"];
}

/**
 * Monta a aplicação sem abrir porta. Usado pelo server.ts (local e Vercel)
 * e pelos testes.
 *
 * O nome não é app.ts de propósito: a Vercel trata src/app.*, src/index.* e
 * src/server.* como ponto de entrada, e o único ponto de entrada é o server.ts.
 */
export function criarApp({ banco, logger = false }: OpcoesApp) {
  const app = Fastify({ logger });

  app.register(healthRoutes, { db: banco.db });

  return app;
}
