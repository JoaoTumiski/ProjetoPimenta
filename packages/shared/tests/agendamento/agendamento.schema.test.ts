import { describe, expect, it } from "vitest";
import {
  carroJaTemHorario,
  motivosDeRecusaPara,
  novoAgendamentoSchema,
  pedidoExpirou,
  podeCancelar,
} from "../../src/agendamento";

const base = {
  carroId: "33333333-3333-4333-8333-333333333333",
  servicoIds: ["44444444-4444-4444-8444-444444444444"],
  inicio: "2026-12-01T14:00:00-03:00",
  avisos: [],
  observacoes: null,
};

describe("novoAgendamentoSchema", () => {
  it("exige endereço quando tem busca", () => {
    const resultado = novoAgendamentoSchema.safeParse({ ...base, tipoAtendimento: "com_busca", endereco: null });
    expect(resultado.success).toBe(false);
  });

  it("aceita sem endereço quando o cliente leva o carro", () => {
    const resultado = novoAgendamentoSchema.safeParse({ ...base, tipoAtendimento: "sem_busca", endereco: null });
    expect(resultado.success).toBe(true);
  });

  it("aceita com busca e endereço", () => {
    const resultado = novoAgendamentoSchema.safeParse({
      ...base,
      tipoAtendimento: "com_busca",
      endereco: { logradouro: "Rua das Flores", numero: "120", bairro: "Centro", cidade: "Curitiba" },
    });
    expect(resultado.success).toBe(true);
  });

  it("exige pelo menos um serviço, sem repetir", () => {
    const pedido = { ...base, tipoAtendimento: "sem_busca", endereco: null };
    expect(novoAgendamentoSchema.safeParse({ ...pedido, servicoIds: [] }).success).toBe(false);
    expect(novoAgendamentoSchema.safeParse({ ...pedido, servicoIds: [base.servicoIds[0], base.servicoIds[0]] }).success).toBe(false);
  });
});

describe("podeCancelar", () => {
  const inicio = "2026-12-01T14:00:00-03:00";

  it("deixa cancelar até o prazo do lava-car", () => {
    expect(podeCancelar({ status: "confirmado", inicio }, 2, new Date("2026-12-01T12:00:00-03:00"))).toBe(true);
    expect(podeCancelar({ status: "confirmado", inicio }, 2, new Date("2026-12-01T12:01:00-03:00"))).toBe(false);
  });

  it("não deixa cancelar o que já começou ou foi cancelado", () => {
    const antes = new Date("2026-11-30T10:00:00-03:00");
    expect(podeCancelar({ status: "em_andamento", inicio }, 2, antes)).toBe(false);
    expect(podeCancelar({ status: "cancelado", inicio }, 2, antes)).toBe(false);
  });

  it("deixa cancelar o pedido pendente a qualquer momento", () => {
    expect(podeCancelar({ status: "pendente", inicio }, 2, new Date("2026-12-01T13:59:00-03:00"))).toBe(true);
  });
});

describe("pedido pendente (ADR-0031)", () => {
  const inicio = "2026-12-01T14:00:00-03:00";

  it("expira quando falta menos de 1 hora sem resposta", () => {
    expect(pedidoExpirou({ status: "pendente", inicio }, new Date("2026-12-01T12:59:00-03:00"))).toBe(false);
    expect(pedidoExpirou({ status: "pendente", inicio }, new Date("2026-12-01T13:00:00-03:00"))).toBe(true);
    expect(pedidoExpirou({ status: "confirmado", inicio }, new Date("2026-12-01T13:30:00-03:00"))).toBe(false);
  });

  it("não deixa o mesmo carro em dois pedidos ativos no mesmo horário", () => {
    const existentes = [{ carroId: "c1", inicio: "2026-12-01T17:00:00.000Z", status: "pendente" as const }];
    expect(carroJaTemHorario(existentes, "c1", inicio)).toBe(true);
    expect(carroJaTemHorario(existentes, "c2", inicio)).toBe(false);
    expect(carroJaTemHorario([{ ...existentes[0]!, status: "recusado" }], "c1", inicio)).toBe(false);
  });
});

describe("avisos e observações do pedido", () => {
  const pedido = { ...base, tipoAtendimento: "sem_busca", endereco: null };

  it("aceita avisos do catálogo e texto livre", () => {
    const resultado = novoAgendamentoSchema.safeParse({
      ...pedido,
      avisos: ["corta_corrente", "cadeirinha"],
      observacoes: " O corta-corrente fica embaixo do banco. ",
    });
    expect(resultado.success && resultado.data.observacoes).toBe("O corta-corrente fica embaixo do banco.");
  });

  it("recusa aviso repetido, desconhecido ou observação longa demais", () => {
    expect(novoAgendamentoSchema.safeParse({ ...pedido, avisos: ["cadeirinha", "cadeirinha"] }).success).toBe(false);
    expect(novoAgendamentoSchema.safeParse({ ...pedido, avisos: ["turbo"] }).success).toBe(false);
    expect(novoAgendamentoSchema.safeParse({ ...pedido, observacoes: "x".repeat(501) }).success).toBe(false);
  });
});

describe("motivos de recusa", () => {
  it("só oferece 'fora da área de busca' quando o pedido tem busca", () => {
    expect(motivosDeRecusaPara("com_busca")).toContain("Fora da área de busca");
    expect(motivosDeRecusaPara("sem_busca")).toEqual(["Horário indisponível"]);
  });
});
