/**
 * Ponto de entrada da API, local e na Vercel.
 *
 * A Vercel detecta este arquivo (src/server.ts) e roda o app como uma
 * função; o padrão documentado por ela é chamar listen() normalmente,
 * sem export default. Por isso não há top-level await aqui.
 *
 * O Fastify é instanciado aqui, e não no criar-app.ts, porque o build da
 * Vercel só aceita como entrada um arquivo que importe "fastify" diretamente.
 */
import Fastify from "fastify";
import { criarBanco } from "./config/database";
import { carregarEnv } from "./config/env";
import { configurarApp } from "./criar-app";

const env = carregarEnv();

// O callback só roda depois que existir conexão, ou seja, com o app já criado.
const banco = criarBanco(env.DATABASE_URL, (erro) =>
  app.log.warn({ err: erro }, "Erro em conexão ociosa do Postgres"),
);
const app = configurarApp(Fastify({ logger: true }), { banco });

app.addHook("onClose", async () => {
  await banco.fechar();
});

for (const sinal of ["SIGINT", "SIGTERM"] as const) {
  process.once(sinal, () => {
    app.log.info(`Recebido ${sinal}, desligando...`);
    void app.close().then(() => process.exit(0));
  });
}

app.listen({ host: env.HOST, port: env.PORT }, (erro) => {
  if (erro) {
    app.log.error(erro);
    void banco.fechar().finally(() => process.exit(1));
  }
});
