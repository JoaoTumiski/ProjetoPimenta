import { describe, expect, it } from "vitest";
import {
  ETAPAS,
  ROTULOS_ETAPA,
  ehEtapaFinal,
  etapaFinal,
  etapasDoFluxo,
  indiceDaEtapa,
  pertenceAoFluxo,
  primeiraEtapa,
  progresso,
  proximaEtapa,
} from "../../src";

describe("fluxos da linha do tempo (ADR-0017)", () => {
  it("com busca percorre as 8 etapas na ordem fixa", () => {
    expect(etapasDoFluxo("com_busca")).toEqual([
      "a_caminho",
      "chegamos_na_origem",
      "levando_o_carro",
      "na_fila",
      "lavando",
      "pronto",
      "entregando",
      "entregue",
    ]);
  });

  it("sem busca tem só fila, lavagem e pronto", () => {
    expect(etapasDoFluxo("sem_busca")).toEqual(["na_fila", "lavando", "pronto"]);
  });

  it("toda etapa tem um rótulo para exibir", () => {
    for (const etapa of ETAPAS) {
      expect(ROTULOS_ETAPA[etapa]).toBeTruthy();
    }
  });

  it("primeira e última etapa de cada fluxo", () => {
    expect(primeiraEtapa("com_busca")).toBe("a_caminho");
    expect(etapaFinal("com_busca")).toBe("entregue");
    expect(primeiraEtapa("sem_busca")).toBe("na_fila");
    expect(etapaFinal("sem_busca")).toBe("pronto");
  });
});

describe("avanço de etapas", () => {
  it("avança uma etapa por vez", () => {
    expect(proximaEtapa("com_busca", "a_caminho")).toBe("chegamos_na_origem");
    expect(proximaEtapa("com_busca", "pronto")).toBe("entregando");
    expect(proximaEtapa("sem_busca", "lavando")).toBe("pronto");
  });

  it("não há próxima etapa depois da final", () => {
    expect(proximaEtapa("com_busca", "entregue")).toBeNull();
    expect(proximaEtapa("sem_busca", "pronto")).toBeNull();
    expect(ehEtapaFinal("sem_busca", "pronto")).toBe(true);
    expect(ehEtapaFinal("com_busca", "pronto")).toBe(false);
  });

  it("recusa etapa que não pertence ao fluxo", () => {
    expect(pertenceAoFluxo("sem_busca", "a_caminho")).toBe(false);
    expect(() => proximaEtapa("sem_busca", "entregando")).toThrow(/não faz parte/);
    expect(() => indiceDaEtapa("sem_busca", "a_caminho")).toThrow(/não faz parte/);
  });
});

describe("progresso da barra", () => {
  it("vai de 1/n na primeira etapa até 1 na final", () => {
    expect(progresso("com_busca", "a_caminho")).toBe(1 / 8);
    expect(progresso("com_busca", "entregue")).toBe(1);
    expect(progresso("sem_busca", "na_fila")).toBeCloseTo(1 / 3);
    expect(progresso("sem_busca", "pronto")).toBe(1);
  });
});
