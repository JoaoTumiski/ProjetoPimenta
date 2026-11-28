import { describe, expect, it } from "vitest";
import { formatarCentavos } from "../../src/comum";
import { codigoLavaCarSchema } from "../../src/lava-car";
import { nomeDoCarro, novoCarroSchema, placaSchema } from "../../src/veiculo";

describe("placaSchema", () => {
  it("aceita placa antiga e Mercosul, normalizando para maiúsculas", () => {
    expect(placaSchema.parse("abc1234")).toBe("ABC1234");
    expect(placaSchema.parse(" BRA2E19 ")).toBe("BRA2E19");
  });

  it("recusa placa com traço ou formato errado", () => {
    expect(placaSchema.safeParse("ABC-1234").success).toBe(false);
    expect(placaSchema.safeParse("AB12345").success).toBe(false);
  });
});

describe("codigoLavaCarSchema", () => {
  it("normaliza para maiúsculas e recusa código curto demais", () => {
    expect(codigoLavaCarSchema.parse("brilho")).toBe("BRILHO");
    expect(codigoLavaCarSchema.safeParse("ab").success).toBe(false);
  });
});

describe("formatarCentavos", () => {
  it("formata em reais", () => {
    expect(formatarCentavos(4990).replace(/\s/g, " ")).toBe("R$ 49,90");
  });
});

describe("novoCarroSchema", () => {
  it("aceita carro sem apelido e devolve o nome por marca e modelo", () => {
    const carro = novoCarroSchema.parse({
      apelido: null,
      marca: "Fiat",
      modelo: "Argo",
      cor: "Branco",
      placa: "qwe4r56",
      porte: "medio",
    });
    expect(carro.placa).toBe("QWE4R56");
    expect(nomeDoCarro(carro)).toBe("Fiat Argo");
    expect(nomeDoCarro({ ...carro, apelido: "Do trabalho" })).toBe("Do trabalho");
  });
});
