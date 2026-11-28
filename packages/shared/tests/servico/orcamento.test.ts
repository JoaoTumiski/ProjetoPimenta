import { describe, expect, it } from "vitest";
import { agendamentoSchema, calcularOrcamento } from "../../src/agendamento";
import { servicoSchema, type Servico } from "../../src/servico";

const lavagem: Servico = servicoSchema.parse({
  id: "11111111-1111-4111-8111-111111111111",
  nome: "Lavagem completa",
  descricao: "",
  precoPorPorte: { pequeno: 6000, medio: 7000, grande: 8000 },
  ativo: true,
});
const cera: Servico = servicoSchema.parse({
  id: "22222222-2222-4222-8222-222222222222",
  nome: "Cera",
  descricao: "",
  precoPorPorte: { pequeno: 3000 },
  ativo: true,
});

describe("servicoSchema", () => {
  it("exige preço para pelo menos um porte", () => {
    expect(servicoSchema.safeParse({ ...lavagem, precoPorPorte: {} }).success).toBe(false);
  });
});

describe("calcularOrcamento", () => {
  it("soma os serviços pelo porte e a taxa quando tem busca", () => {
    const orcamento = calcularOrcamento({
      servicos: [lavagem, cera],
      porte: "pequeno",
      tipoAtendimento: "com_busca",
      taxaBuscaDoLavaCar: 1500,
    });
    expect(orcamento).toMatchObject({ subtotalCentavos: 9000, taxaBuscaCentavos: 1500, totalCentavos: 10500 });
    expect(orcamento.itens.map((i) => i.nome)).toEqual(["Lavagem completa", "Cera"]);
  });

  it("não cobra taxa quando o cliente leva o carro", () => {
    const orcamento = calcularOrcamento({
      servicos: [lavagem],
      porte: "grande",
      tipoAtendimento: "sem_busca",
      taxaBuscaDoLavaCar: 1500,
    });
    expect(orcamento).toMatchObject({ taxaBuscaCentavos: null, totalCentavos: 8000 });
  });

  it("recusa serviço que não atende o porte e busca em lava-car sem busca", () => {
    const pedido = { porte: "grande" as const, tipoAtendimento: "sem_busca" as const, taxaBuscaDoLavaCar: null };
    expect(() => calcularOrcamento({ ...pedido, servicos: [cera] })).toThrow("não atende");
    expect(() =>
      calcularOrcamento({ ...pedido, servicos: [lavagem], tipoAtendimento: "com_busca" }),
    ).toThrow("não faz busca");
  });
});

describe("agendamentoSchema", () => {
  it("recusa total que não bate com serviços e taxa", () => {
    const agendamento = {
      id: "33333333-3333-4333-8333-333333333333",
      carroId: "44444444-4444-4444-8444-444444444444",
      servicos: [{ servicoId: lavagem.id, nome: lavagem.nome, precoCentavos: 6000 }],
      tipoAtendimento: "sem_busca",
      inicio: "2026-12-01T14:00:00-03:00",
      status: "confirmado",
      endereco: null,
      taxaBuscaCentavos: null,
      atendimentoId: null,
      motivoRecusa: null,
      avisos: [],
      observacoes: null,
    };
    expect(agendamentoSchema.safeParse({ ...agendamento, totalCentavos: 6000 }).success).toBe(true);
    expect(agendamentoSchema.safeParse({ ...agendamento, totalCentavos: 5000 }).success).toBe(false);
  });
});

describe("motivo da recusa", () => {
  const base = {
    id: "33333333-3333-4333-8333-333333333333",
    carroId: "44444444-4444-4444-8444-444444444444",
    servicos: [{ servicoId: lavagem.id, nome: lavagem.nome, precoCentavos: 6000 }],
    tipoAtendimento: "sem_busca",
    inicio: "2026-12-01T14:00:00-03:00",
    endereco: null,
    taxaBuscaCentavos: null,
    totalCentavos: 6000,
    atendimentoId: null,
    avisos: [],
    observacoes: null,
  };

  it("é obrigatório no recusado e proibido nos outros", () => {
    expect(agendamentoSchema.safeParse({ ...base, status: "recusado", motivoRecusa: "Horário indisponível" }).success).toBe(true);
    expect(agendamentoSchema.safeParse({ ...base, status: "recusado", motivoRecusa: null }).success).toBe(false);
    expect(agendamentoSchema.safeParse({ ...base, status: "pendente", motivoRecusa: "x" }).success).toBe(false);
  });
});
