import { describe, expect, it } from "vitest";
import { atendimentoSchema, avancarAtendimento, iniciarAtendimento } from "../../src/linha-do-tempo";

const agendamento = {
  id: "11111111-1111-4111-8111-111111111111",
  carroId: "22222222-2222-4222-8222-222222222222",
  tipoAtendimento: "sem_busca" as const,
  status: "confirmado" as const,
};
const id = "33333333-3333-4333-8333-333333333333";

describe("ações da equipe na linha do tempo", () => {
  it("inicia na primeira etapa e avança até a final", () => {
    let atendimento = iniciarAtendimento({ id, agendamento, motorista: "Carlos" });
    expect(atendimento).toMatchObject({ etapaAtual: "na_fila", motorista: null });

    atendimento = avancarAtendimento(avancarAtendimento(atendimento));
    expect(atendimento.etapaAtual).toBe("pronto");
    expect(() => atendimentoSchema.parse(atendimento)).not.toThrow();
    expect(() => avancarAtendimento(atendimento)).toThrow("já terminou");
  });

  it("com busca, começa a caminho e leva o motorista", () => {
    const atendimento = iniciarAtendimento({
      id,
      agendamento: { ...agendamento, tipoAtendimento: "com_busca" },
      motorista: "Carlos",
    });
    expect(atendimento).toMatchObject({ etapaAtual: "a_caminho", motorista: { nome: "Carlos" } });
  });

  it("só inicia agendamento confirmado", () => {
    expect(() => iniciarAtendimento({ id, agendamento: { ...agendamento, status: "pendente" }, motorista: null })).toThrow(
      "confirmado",
    );
  });
});
