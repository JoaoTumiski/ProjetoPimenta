import { describe, expect, it } from "vitest";
import { atendimentoSchema } from "../../src/linha-do-tempo";

const base = {
  id: "11111111-1111-4111-8111-111111111111",
  agendamentoId: "22222222-2222-4222-8222-222222222222",
  carroId: "33333333-3333-4333-8333-333333333333",
  motorista: null,
};
const em = "2026-12-01T14:00:00-03:00";

describe("atendimentoSchema", () => {
  it("aceita histórico na ordem do fluxo com a etapa atual no fim", () => {
    const resultado = atendimentoSchema.safeParse({
      ...base,
      tipoAtendimento: "com_busca",
      etapaAtual: "chegamos_na_origem",
      historico: [
        { etapa: "a_caminho", em },
        { etapa: "chegamos_na_origem", em },
      ],
    });
    expect(resultado.success).toBe(true);
  });

  it("recusa histórico que pula etapa", () => {
    const resultado = atendimentoSchema.safeParse({
      ...base,
      tipoAtendimento: "com_busca",
      etapaAtual: "levando_o_carro",
      historico: [
        { etapa: "a_caminho", em },
        { etapa: "levando_o_carro", em },
      ],
    });
    expect(resultado.success).toBe(false);
  });

  it("recusa etapa que não existe no fluxo sem busca", () => {
    const resultado = atendimentoSchema.safeParse({
      ...base,
      tipoAtendimento: "sem_busca",
      etapaAtual: "a_caminho",
      historico: [{ etapa: "a_caminho", em }],
    });
    expect(resultado.success).toBe(false);
  });

  it("recusa etapa atual diferente da última do histórico", () => {
    const resultado = atendimentoSchema.safeParse({
      ...base,
      tipoAtendimento: "sem_busca",
      etapaAtual: "pronto",
      historico: [{ etapa: "na_fila", em }],
    });
    expect(resultado.success).toBe(false);
  });
});
