import type { FastifyPluginAsync } from "fastify";
import type { Database } from "../../config/database";
import { criarHealthController } from "./health.controller";
import { criarHealthRepository } from "./health.repository";
import { healthSchema } from "./health.schema";
import { criarHealthService } from "./health.service";

export const healthRoutes: FastifyPluginAsync<{ db: Database }> = async (app, { db }) => {
  const repository = criarHealthRepository(db);
  const service = criarHealthService(repository, (erro) =>
    app.log.warn({ err: erro }, "Banco indisponível no health check"),
  );
  const controller = criarHealthController(service);

  app.get("/health", { schema: healthSchema }, controller.verificar);
};
