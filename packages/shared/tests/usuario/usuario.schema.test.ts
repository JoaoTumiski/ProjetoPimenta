import { describe, expect, it } from "vitest";
import { recusaSchema } from "../../src/agendamento";
import { primeiroNome, usuarioSchema } from "../../src/usuario";

describe("usuário", () => {
  it("aceita cliente e equipe e tira o primeiro nome", () => {
    const usuario = usuarioSchema.parse({
      id: "5d0e1f2a-3b4c-4d5e-8f60-718293a4b5c6",
      nome: "Ana  Souza",
      email: "ana@exemplo.com",
      telefone: null,
      papel: "equipe",
    });
    expect(primeiroNome(usuario)).toBe("Ana");
    expect(usuarioSchema.safeParse({ ...usuario, papel: "admin" }).success).toBe(false);
  });
});

describe("recusa", () => {
  it("exige motivo", () => {
    expect(recusaSchema.safeParse({ motivo: "  " }).success).toBe(false);
    expect(recusaSchema.parse({ motivo: " Horário indisponível " }).motivo).toBe("Horário indisponível");
  });
});
