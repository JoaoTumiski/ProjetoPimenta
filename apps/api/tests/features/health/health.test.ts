import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { criarApp } from "../../../src/criar-app";
import { criarBanco, type Banco, type Database } from "../../../src/config/database";
import { carregarEnv } from "../../../src/config/env";
import { criarHealthService } from "../../../src/features/health/health.service";

describe("health service", () => {
  it("retorna ok quando o banco responde", async () => {
    const service = criarHealthService({ pingBanco: async () => {} });
    const resultado = await service.verificar();
    expect(resultado.status).toBe("ok");
    expect(resultado.banco).toBe("ok");
  });

  it("retorna degradado e avisa quando o banco falha", async () => {
    const falhas: unknown[] = [];
    const service = criarHealthService(
      {
        pingBanco: async () => {
          throw new Error("conexão recusada");
        },
      },
      (erro) => falhas.push(erro),
    );
    const resultado = await service.verificar();
    expect(resultado).toMatchObject({ status: "degradado", banco: "erro" });
    expect(falhas).toHaveLength(1);
  });
});

describe("GET /health com banco fora do ar", () => {
  it("responde 503 sem expor o erro interno", async () => {
    const dbQueFalha = {
      execute: async () => {
        throw new Error("senha incorreta para o usuário pimenta");
      },
    } as unknown as Database;
    const app = criarApp({ banco: { db: dbQueFalha, fechar: async () => {} } });

    const resposta = await app.inject({ method: "GET", url: "/health" });

    expect(resposta.statusCode).toBe(503);
    expect(resposta.json()).toMatchObject({ status: "degradado", banco: "erro" });
    expect(resposta.body).not.toContain("senha");
    await app.close();
  });
});

// Integração: precisa do Postgres local rodando (pnpm db:up na raiz).
describe("GET /health com o Postgres local", () => {
  let banco: Banco;

  beforeAll(() => {
    banco = criarBanco(carregarEnv().DATABASE_URL);
  });

  afterAll(async () => {
    await banco.fechar();
  });

  it("responde 200 com banco ok", async () => {
    const app = criarApp({ banco });

    const resposta = await app.inject({ method: "GET", url: "/health" });

    expect(resposta.statusCode).toBe(200);
    expect(resposta.json()).toMatchObject({ status: "ok", banco: "ok" });
    await app.close();
  });
});
