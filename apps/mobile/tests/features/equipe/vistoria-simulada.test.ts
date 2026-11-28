import { describe, expect, it } from "vitest";
import { fotosTiradas, marcarFotoTirada, momentoDaVistoria } from "../../../src/features/equipe/vistoria-simulada";

describe("vistoria simulada", () => {
  it("acontece na entrada e na saída do carro, nos dois tipos de atendimento", () => {
    expect(momentoDaVistoria("com_busca", "chegamos_na_origem")).toBe("entrada");
    expect(momentoDaVistoria("com_busca", "entregando")).toBe("saida");
    expect(momentoDaVistoria("com_busca", "lavando")).toBeNull();
    expect(momentoDaVistoria("sem_busca", "na_fila")).toBe("entrada");
    expect(momentoDaVistoria("sem_busca", "pronto")).toBe("saida");
  });

  it("marca cada ângulo uma vez, separado por atendimento e momento", () => {
    marcarFotoTirada("a1", "entrada", "Frente");
    marcarFotoTirada("a1", "entrada", "Frente");
    marcarFotoTirada("a1", "entrada", "Traseira");
    expect(fotosTiradas("a1", "entrada")).toEqual(["Frente", "Traseira"]);
    expect(fotosTiradas("a1", "saida")).toEqual([]);
    expect(fotosTiradas("a2", "entrada")).toEqual([]);
  });
});
