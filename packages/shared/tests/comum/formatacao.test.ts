import { describe, expect, it } from "vitest";
import { enderecoSchema, formatarData, formatarDia, formatarEndereco, formatarDiaEHora, formatarHora } from "../../src/comum";

const agora = new Date(2026, 10, 27, 9, 0); // sex, 27 de nov de 2026, 9h (local)
const em = (dia: number, hora: number, minuto = 0) => new Date(2026, 10, dia, hora, minuto).toISOString();

describe("formatação de datas", () => {
  it("formata a hora com dois dígitos", () => {
    expect(formatarHora(em(27, 8, 5))).toBe("08:05");
  });

  it("usa Hoje, Amanhã e Ontem quando cabe", () => {
    expect(formatarDia(em(27, 23, 59), agora)).toBe("Hoje");
    expect(formatarDia(em(28, 0, 1), agora)).toBe("Amanhã");
    expect(formatarDia(em(26, 10), agora)).toBe("Ontem");
  });

  it("mostra dia da semana, dia e mês nos outros casos", () => {
    expect(formatarDiaEHora(em(30, 10), agora)).toBe("seg, 30 de nov, 10:00");
  });

  it("formata data sem hora sem cair no dia anterior pelo UTC", () => {
    expect(formatarData("2026-12-01")).toBe("1 de dez");
  });

  it("formata o endereço numa linha, pulando o complemento vazio", () => {
    expect(formatarEndereco({ logradouro: "Rua A", numero: "10", complemento: "", bairro: "Centro" })).toBe(
      "Rua A, 10 · Centro",
    );
    expect(formatarEndereco({ logradouro: "Rua A", numero: "10", complemento: "Ap. 2", bairro: "Centro" })).toBe(
      "Rua A, 10 · Ap. 2 · Centro",
    );
  });
});

describe("enderecoSchema", () => {
  const endereco = { logradouro: "Rua A", numero: "10", bairro: "Centro", cidade: "Curitiba" };

  it("aceita endereço com e sem localização, e recusa coordenada fora do mapa", () => {
    expect(enderecoSchema.safeParse(endereco).success).toBe(true);
    expect(enderecoSchema.safeParse({ ...endereco, localizacao: { latitude: -25.43, longitude: -49.27 } }).success).toBe(true);
    expect(enderecoSchema.safeParse({ ...endereco, localizacao: { latitude: -125, longitude: 0 } }).success).toBe(false);
  });
});
