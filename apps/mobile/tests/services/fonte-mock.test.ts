import {
  agendamentoSchema,
  atendimentoSchema,
  carroSchema,
  lavaCarSchema,
  servicoSchema,
} from "@pimenta/shared";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ErroDeNegocio } from "../../src/services/fonte-de-dados";
import {
  ATENDIMENTO_BRILHO_ID,
  ATENDIMENTO_ESPUMA_ID,
  BRILHO,
  dataRelativa,
  ESPUMA,
  LAVA_CARS,
} from "../../src/services/mock/dados";
import { CONFIRMACAO_AUTOMATICA_MS, criarFonteMock } from "../../src/services/mock/fonte-mock";
import { INTERVALO_MS, reiniciarSimulacao, simularAtendimento } from "../../src/services/mock/simulacao-atendimento";

/** Fonte sem atraso, já logada no lava-car informado. */
async function fonteLogada(dados = BRILHO) {
  const fonte = criarFonteMock({ latenciaMs: 0 });
  await fonte.auth.entrar(dados.lavaCar.id, "cliente@exemplo.com", "senha");
  return fonte;
}

describe("dados fictícios seguem os contratos do @pimenta/shared", () => {
  it.each(LAVA_CARS.map((dados) => [dados.lavaCar.codigo, dados] as const))("%s é válido", (_, dados) => {
    expect(() => lavaCarSchema.parse(dados.lavaCar)).not.toThrow();
    dados.carros.forEach((carro) => expect(() => carroSchema.parse(carro)).not.toThrow());
    dados.servicos.forEach((servico) => expect(() => servicoSchema.parse(servico)).not.toThrow());
    dados.agendamentos.forEach((a) => expect(() => agendamentoSchema.parse(a)).not.toThrow());
  });
});

describe("simulação da linha do tempo", () => {
  const agendamento = BRILHO.agendamentos[0]!;

  it("começa na primeira etapa e avança uma a cada intervalo", () => {
    reiniciarSimulacao();
    const inicio = Date.now();
    const primeiro = simularAtendimento(ATENDIMENTO_BRILHO_ID, agendamento, inicio);
    const depois = simularAtendimento(ATENDIMENTO_BRILHO_ID, agendamento, inicio + 2 * INTERVALO_MS);

    expect(depois.historico.length).toBeGreaterThan(primeiro.historico.length);
    expect(() => atendimentoSchema.parse(depois)).not.toThrow();
  });

  it("para na etapa final", () => {
    const final = simularAtendimento(ATENDIMENTO_BRILHO_ID, agendamento, Date.now() + 100 * INTERVALO_MS);
    expect(final.etapaAtual).toBe("entregue");
    expect(() => atendimentoSchema.parse(final)).not.toThrow();
  });
});

describe("fonte fictícia", () => {
  it("encontra cada lava-car pelo código, sem diferenciar maiúsculas", async () => {
    const fonte = criarFonteMock({ latenciaMs: 0 });
    expect(await fonte.lavaCar.buscarPorCodigo("brilho")).toMatchObject({ cidade: "Foz do Iguaçu" });
    expect(await fonte.lavaCar.buscarPorCodigo("Espuma")).toMatchObject({ cidade: "Cascavel" });
    expect(await fonte.lavaCar.buscarPorCodigo("NAOEXISTE")).toBeNull();
  });

  it("cada lava-car mostra só os próprios dados, como na API", async () => {
    const brilho = await fonteLogada(BRILHO);
    const espuma = await fonteLogada(ESPUMA);

    expect((await brilho.carros.listar()).map((c) => c.placa)).toEqual(BRILHO.carros.map((c) => c.placa));
    expect((await espuma.carros.listar()).map((c) => c.placa)).toEqual(ESPUMA.carros.map((c) => c.placa));
    expect((await espuma.servicos.listar()).map((s) => s.id)).toEqual(ESPUMA.servicos.map((s) => s.id));
    expect(await espuma.atendimentos.buscar(ATENDIMENTO_ESPUMA_ID)).toMatchObject({ tipoAtendimento: "sem_busca" });
    await expect(espuma.atendimentos.buscar(ATENDIMENTO_BRILHO_ID)).rejects.toBeInstanceOf(ErroDeNegocio);
  });

  it("pede login antes de mostrar dados", async () => {
    await expect(criarFonteMock({ latenciaMs: 0 }).carros.listar()).rejects.toBeInstanceOf(ErroDeNegocio);
  });

  it("agenda com busca, calcula o total pelo porte e ocupa a vaga", async () => {
    const f = await fonteLogada();
    const amanha = dataRelativa(1);
    const [horario] = (await f.agenda.horariosDisponiveis(amanha)).filter((h) => h.vagas > 0);
    const carro = BRILHO.carros[1]!; // grande
    const [lavagem, cera] = [BRILHO.servicos[1]!, BRILHO.servicos[2]!];

    const agendamento = await f.agenda.agendar({
      carroId: carro.id,
      servicoIds: [lavagem.id, cera.id],
      tipoAtendimento: "com_busca",
      inicio: horario!.inicio,
      endereco: { logradouro: "Rua A", numero: "1", bairro: "Centro", cidade: "Foz do Iguaçu" },
    });

    expect(agendamento.status).toBe("pendente");
    expect(agendamento.totalCentavos).toBe(
      lavagem.precoPorPorte.grande! + cera.precoPorPorte.grande! + BRILHO.lavaCar.taxaBuscaCentavos!,
    );
    const vagas = (await f.agenda.horariosDisponiveis(amanha)).find((h) => h.inicio === horario!.inicio)!.vagas;
    expect(vagas).toBe(horario!.vagas - 1);
  });

  it("recusa busca em lava-car que não faz busca", async () => {
    const f = await fonteLogada(ESPUMA);
    const [horario] = (await f.agenda.horariosDisponiveis(dataRelativa(1))).filter((h) => h.vagas > 0);

    await expect(
      f.agenda.agendar({
        carroId: ESPUMA.carros[0]!.id,
        servicoIds: [ESPUMA.servicos[0]!.id],
        tipoAtendimento: "com_busca",
        inicio: horario!.inicio,
        endereco: { logradouro: "Rua A", numero: "1", bairro: "Centro", cidade: "Cascavel" },
      }),
    ).rejects.toThrow("não faz busca");
  });

  it("recusa horário lotado com erro de negócio", async () => {
    const f = await fonteLogada();
    const lotado = (await f.agenda.horariosDisponiveis(dataRelativa(1))).find((h) => h.vagas === 0);

    await expect(
      f.agenda.agendar({
        carroId: BRILHO.carros[0]!.id,
        servicoIds: [BRILHO.servicos[0]!.id],
        tipoAtendimento: "sem_busca",
        inicio: lotado!.inicio,
        endereco: null,
      }),
    ).rejects.toBeInstanceOf(ErroDeNegocio);
  });

  it("não deixa a tela alterar os dados sem passar pela fonte", async () => {
    const f = await fonteLogada();
    const carros = await f.carros.listar();
    carros[0]!.modelo = "Alterado";
    expect((await f.carros.listar())[0]!.modelo).toBe(BRILHO.carros[0]!.modelo);
  });
});

describe("carros e serviços", () => {
  it("cadastra carro e recusa placa repetida", async () => {
    const f = await fonteLogada();
    const novo = { apelido: null, marca: "Fiat", modelo: "Argo", cor: "Branco", placa: "QWE4R56", porte: "medio" as const };

    await f.carros.adicionar(novo);
    expect(await f.carros.listar()).toHaveLength(BRILHO.carros.length + 1);
    await expect(f.carros.adicionar({ ...novo, placa: BRILHO.carros[0]!.placa })).rejects.toBeInstanceOf(
      ErroDeNegocio,
    );
  });

  it("recusa serviço que não atende o porte do carro", async () => {
    const f = await fonteLogada();
    const [horario] = (await f.agenda.horariosDisponiveis(dataRelativa(1))).filter((h) => h.vagas > 0);
    const soPequenoEMedio = BRILHO.servicos.find((s) => s.precoPorPorte.grande === undefined)!;

    await expect(
      f.agenda.agendar({
        carroId: BRILHO.carros[1]!.id, // grande
        servicoIds: [soPequenoEMedio.id],
        tipoAtendimento: "sem_busca",
        inicio: horario!.inicio,
        endereco: null,
      }),
    ).rejects.toThrow("não atende");
  });

  it("cancela dentro do prazo, libera a vaga e recusa o que já começou", async () => {
    const f = await fonteLogada();
    const [horario] = (await f.agenda.horariosDisponiveis(dataRelativa(2))).filter((h) => h.vagas > 0);
    const agendamento = await f.agenda.agendar({
      carroId: BRILHO.carros[0]!.id,
      servicoIds: [BRILHO.servicos[0]!.id],
      tipoAtendimento: "sem_busca",
      inicio: horario!.inicio,
      endereco: null,
    });

    expect((await f.agenda.cancelar(agendamento.id)).status).toBe("cancelado");
    const vagas = (await f.agenda.horariosDisponiveis(dataRelativa(2))).find((h) => h.inicio === horario!.inicio)!.vagas;
    expect(vagas).toBe(horario!.vagas);
    await expect(f.agenda.cancelar(BRILHO.agendamentos[0]!.id)).rejects.toBeInstanceOf(ErroDeNegocio);
  });
});

describe("pedido confirmado pelo lava-car (ADR-0031)", () => {
  afterEach(() => vi.restoreAllMocks());

  async function pedirAmanha(f: Awaited<ReturnType<typeof fonteLogada>>, carroId = BRILHO.carros[0]!.id) {
    const [horario] = (await f.agenda.horariosDisponiveis(dataRelativa(1))).filter((h) => h.vagas > 0);
    return f.agenda.agendar({
      carroId,
      servicoIds: [BRILHO.servicos[0]!.id],
      tipoAtendimento: "sem_busca",
      inicio: horario!.inicio,
      endereco: null,
    });
  }

  it("o lava-car fictício confirma sozinho depois de um tempo", async () => {
    const f = await fonteLogada();
    const pedido = await pedirAmanha(f);
    const statusDe = async () => (await f.agenda.listarAgendamentos()).find((a) => a.id === pedido.id)!.status;

    expect(await statusDe()).toBe("pendente");
    const agora = Date.now();
    vi.spyOn(Date, "now").mockReturnValue(agora + CONFIRMACAO_AUTOMATICA_MS + 1);
    expect(await statusDe()).toBe("confirmado");
  });

  it("recusa simulada vem com motivo e libera a vaga", async () => {
    const f = await fonteLogada();
    const pedido = await pedirAmanha(f);
    f.simularResposta(pedido.id, "recusar");

    const recusado = (await f.agenda.listarAgendamentos()).find((a) => a.id === pedido.id)!;
    expect(recusado).toMatchObject({ status: "recusado", motivoRecusa: "Horário indisponível" });
    expect(() => agendamentoSchema.parse(recusado)).not.toThrow();
    const vaga = (await f.agenda.horariosDisponiveis(dataRelativa(1))).find((h) => h.inicio === pedido.inicio)!;
    expect(vaga.vagas).toBe(2);
  });

  it("não deixa o mesmo carro pedir duas vezes o mesmo horário", async () => {
    const f = await fonteLogada();
    await pedirAmanha(f);
    await expect(pedirAmanha(f)).rejects.toThrow("já tem um pedido nesse horário");
  });
});
