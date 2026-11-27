import Fastify, { type FastifyInstance, type FastifyServerOptions } from "fastify";
import type { Banco } from "./config/database";
import { healthRoutes } from "./features/health/health.routes";

export interface DependenciasApp {
  banco: Banco;
}

export interface OpcoesApp extends DependenciasApp {
  logger?: FastifyServerOptions["logger"];
}

/**
 * Registra as features numa instância do Fastify já criada.
 *
 * O server.ts cria a instância ele mesmo porque o build da Vercel exige que o
 * arquivo de entrada importe "fastify" diretamente; sem isso o deploy falha
 * com "No entrypoint found which imports fastify".
 */
export function configurarApp(app: FastifyInstance, { banco }: DependenciasApp) {
  app.register(healthRoutes, { db: banco.db });
  return app;
}

/**
 * Cria e configura a aplicação sem abrir porta. Usado pelos testes.
 *
 * O nome não é app.ts de propósito: a Vercel trata src/app.*, src/index.* e
 * src/server.* como ponto de entrada, e o único ponto de entrada é o server.ts.
 */
export function criarApp({ banco, logger = false }: OpcoesApp) {
  return configurarApp(Fastify({ logger }), { banco });
}
