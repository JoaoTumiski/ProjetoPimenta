import {
  agendamentoSchema,
  atendimentoSchema,
  carroSchema,
  lavaCarSchema,
  servicoSchema,
  usuarioSchema,
} from "@pimenta/shared";
import { describe, expect, it } from "vitest";
import { ErroDeNegocio } from "../../src/services/fonte-de-dados";
import {
  ATENDIMENTO_BRILHO_ID,
  ATENDIMENTO_ESPUMA_ID,
  BRILHO,
  daquiA,
  dataRelativa,
  ESPUMA,
  LAVA_CARS,
} from "../../src/services/mock/dados";
import { criarFonteMock } from "../../src/services/mock/fonte-mock";
import { INTERVALO_MS, reiniciarSimulacao, simularAtendimento } from "../../src/services/mock/simulacao-atendimento";

const JOAO = BRILHO.clientes[0]!;
const BRUNO = ESPUMA.clientes[0]!;

/** Fonte sem atraso, já logada no lava-car informado (como cliente, salvo pedido). */
async function fonteLogada(dados = BRILHO, papel: "cliente" | "equipe" = "cliente") {
  const fonte = criarFonteMock({ latenciaMs: 0 });
  await fonte.auth.entrar(dados.lavaCar.id, papel === "equipe" ? "equipe@exemplo.com" : "cliente@exemplo.com", "senha");
  return fonte;
}

describe("dados fictícios seguem os contratos do @pimenta/shared", () => {
  it.each(LAVA_CARS.map((dados) => [dados.lavaCar.codigo, dados] as const))("%s é válido", (_, dados) => {
    expect(() => lavaCarSchema.parse(dados.lavaCar)).not.toThrow();
    expect(() => usuarioSchema.parse(dados.equipe)).not.toThrow();
    dados.servicos.forEach((servico) => expect(() => servicoSchema.parse(servico)).not.toThrow());
    for (const cliente of dados.clientes) {
      expect(() => usuarioSchema.parse(cliente.usuario)).not.toThrow();
      cliente.carros.forEach((carro) => expect(() => carroSchema.parse(carro)).not.toThrow());
      cliente.agendamentos.forEach((a) => expect(() => agendamentoSchema.parse(a)).not.toThrow());
    }
  });
});

describe("simulação da linha do tempo", () => {
  const agendamento = JOAO.agendamentos[0]!;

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

    expect((await brilho.carros.listar()).map((c) => c.placa)).toEqual(JOAO.carros.map((c) => c.placa));
    expect((await espuma.carros.listar()).map((c) => c.placa)).toEqual(BRUNO.carros.map((c) => c.placa));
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
    const carro = JOAO.carros[1]!; // grande
    const [lavagem, cera] = [BRILHO.servicos[1]!, BRILHO.servicos[2]!];

    const agendamento = await f.agenda.agendar({
      carroId: carro.id,
      avisos: [],
      observacoes: null,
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

  it("cada lava-car cobra a própria taxa de busca", async () => {
    const f = await fonteLogada(ESPUMA);
    const [horario] = (await f.agenda.horariosDisponiveis(dataRelativa(1))).filter((h) => h.vagas > 0);
    const servico = ESPUMA.servicos[0]!;

    const agendamento = await f.agenda.agendar({
      carroId: BRUNO.carros[0]!.id,
      avisos: [],
      observacoes: null,
      servicoIds: [servico.id],
      tipoAtendimento: "com_busca",
      inicio: horario!.inicio,
      endereco: { logradouro: "Rua A", numero: "1", bairro: "Centro", cidade: "Cascavel" },
    });
    expect(agendamento.taxaBuscaCentavos).toBe(ESPUMA.lavaCar.taxaBuscaCentavos);
    expect(agendamento.totalCentavos).toBe(servico.precoPorPorte.medio! + ESPUMA.lavaCar.taxaBuscaCentavos!);
  });

  it("recusa horário lotado com erro de negócio", async () => {
    const f = await fonteLogada();
    const lotado = (await f.agenda.horariosDisponiveis(dataRelativa(1))).find((h) => h.vagas === 0);

    await expect(
      f.agenda.agendar({
        carroId: JOAO.carros[0]!.id,
        avisos: [],
        observacoes: null,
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
    expect((await f.carros.listar())[0]!.modelo).toBe(JOAO.carros[0]!.modelo);
  });
});

describe("carros e serviços", () => {
  it("cadastra carro e recusa placa repetida", async () => {
    const f = await fonteLogada();
    const novo = { apelido: null, marca: "Fiat", modelo: "Argo", cor: "Branco", placa: "QWE4R56", porte: "medio" as const };

    await f.carros.adicionar(novo);
    expect(await f.carros.listar()).toHaveLength(JOAO.carros.length + 1);
    await expect(f.carros.adicionar({ ...novo, placa: JOAO.carros[0]!.placa })).rejects.toBeInstanceOf(
      ErroDeNegocio,
    );
  });

  it("recusa serviço que não atende o porte do carro", async () => {
    const f = await fonteLogada();
    const [horario] = (await f.agenda.horariosDisponiveis(dataRelativa(1))).filter((h) => h.vagas > 0);
    const soPequenoEMedio = BRILHO.servicos.find((s) => s.precoPorPorte.grande === undefined)!;

    await expect(
      f.agenda.agendar({
        carroId: JOAO.carros[1]!.id, // grande
        avisos: [],
        observacoes: null,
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
      carroId: JOAO.carros[0]!.id,
      avisos: [],
      observacoes: null,
      servicoIds: [BRILHO.servicos[0]!.id],
      tipoAtendimento: "sem_busca",
      inicio: horario!.inicio,
      endereco: null,
    });

    expect((await f.agenda.cancelar(agendamento.id)).status).toBe("cancelado");
    const vagas = (await f.agenda.horariosDisponiveis(dataRelativa(2))).find((h) => h.inicio === horario!.inicio)!.vagas;
    expect(vagas).toBe(horario!.vagas);
    await expect(f.agenda.cancelar(JOAO.agendamentos[0]!.id)).rejects.toBeInstanceOf(ErroDeNegocio);
  });
});


describe("equipe responde aos pedidos (ADR-0031)", () => {
  /** Cliente e equipe no mesmo "celular": a mesma fonte, trocando de login. */
  async function pedirComoCliente() {
    const f = await fonteLogada(BRILHO, "cliente");
    const [horario] = (await f.agenda.horariosDisponiveis(dataRelativa(1))).filter((h) => h.vagas > 0);
    const pedido = await f.agenda.agendar({
      carroId: JOAO.carros[0]!.id,
      avisos: [],
      observacoes: null,
      servicoIds: [BRILHO.servicos[0]!.id],
      tipoAtendimento: "sem_busca",
      inicio: horario!.inicio,
      endereco: null,
    });
    const comoEquipe = () => f.auth.entrar(BRILHO.lavaCar.id, "equipe@brilho.com", "x");
    const comoCliente = () => f.auth.entrar(BRILHO.lavaCar.id, "joao@exemplo.com", "x");
    return { f, pedido, comoEquipe, comoCliente };
  }

  it("a equipe vê os pedidos de todos os clientes, com cliente e carro", async () => {
    const f = await fonteLogada(BRILHO, "equipe");
    const agenda = await f.equipe.listarAgenda();
    const pendentes = agenda.filter((item) => item.agendamento.status === "pendente");

    expect(new Set(agenda.map((item) => item.cliente.nome)).size).toBe(BRILHO.clientes.length);
    expect(pendentes.length).toBeGreaterThan(0);
    expect(pendentes[0]!.carro.placa).toMatch(/^[A-Z]{3}/);
  });

  it("o cliente pede, a equipe confirma e o cliente vê confirmado", async () => {
    const { f, pedido, comoEquipe, comoCliente } = await pedirComoCliente();
    await comoEquipe();
    await f.equipe.confirmar(pedido.id);
    await expect(f.equipe.confirmar(pedido.id)).rejects.toThrow("já foi respondido");

    await comoCliente();
    expect((await f.agenda.listarAgendamentos()).find((a) => a.id === pedido.id)!.status).toBe("confirmado");
  });

  it("a recusa leva o motivo ao cliente e libera a vaga", async () => {
    const { f, pedido, comoEquipe, comoCliente } = await pedirComoCliente();
    await comoEquipe();
    await expect(f.equipe.recusar(pedido.id, "  ")).rejects.toBeInstanceOf(ErroDeNegocio);
    await f.equipe.recusar(pedido.id, "Equipamento em manutenção");

    await comoCliente();
    const recusado = (await f.agenda.listarAgendamentos()).find((a) => a.id === pedido.id)!;
    expect(recusado).toMatchObject({ status: "recusado", motivoRecusa: "Equipamento em manutenção" });
    const vaga = (await f.agenda.horariosDisponiveis(dataRelativa(1))).find((h) => h.inicio === pedido.inicio)!;
    expect(vaga.vagas).toBe(2);
  });

  it("cliente não usa as ações da equipe, e a equipe não responde pedido cancelado", async () => {
    const { f, pedido, comoEquipe } = await pedirComoCliente();
    await expect(f.equipe.listarAgenda()).rejects.toThrow("Só a equipe");
    await f.agenda.cancelar(pedido.id);
    await comoEquipe();
    await expect(f.equipe.confirmar(pedido.id)).rejects.toThrow("cancelou");
  });

  it("não deixa o mesmo carro pedir duas vezes o mesmo horário", async () => {
    const { f, pedido } = await pedirComoCliente();
    await expect(
      f.agenda.agendar({
        carroId: pedido.carroId,
        avisos: [],
        observacoes: null,
        servicoIds: [BRILHO.servicos[0]!.id],
        tipoAtendimento: "sem_busca",
        inicio: pedido.inicio,
        endereco: null,
      }),
    ).rejects.toThrow("já tem um pedido nesse horário");
  });
});

describe("equipe inicia e avança o atendimento", () => {
  it("inicia um confirmado de hoje, avança até o fim e o cliente acompanha", async () => {
    const f = await fonteLogada(BRILHO, "equipe");
    const deHoje = (await f.equipe.listarAgenda()).find(
      (item) => item.agendamento.status === "confirmado" && item.agendamento.tipoAtendimento === "sem_busca",
    )!;

    let atendimento = await f.equipe.iniciar(deHoje.agendamento.id);
    expect(atendimento.etapaAtual).toBe("na_fila");
    await expect(f.equipe.iniciar(deHoje.agendamento.id)).rejects.toThrow("confirmado");

    atendimento = await f.equipe.avancarEtapa(atendimento.id);
    atendimento = await f.equipe.avancarEtapa(atendimento.id);
    expect(atendimento.etapaAtual).toBe("pronto");
    expect(() => atendimentoSchema.parse(atendimento)).not.toThrow();
    await expect(f.equipe.avancarEtapa(atendimento.id)).rejects.toThrow("já terminou");

    const depois = (await f.equipe.listarAgenda()).find((i) => i.agendamento.id === deHoje.agendamento.id)!;
    expect(depois.agendamento).toMatchObject({ status: "concluido", atendimentoId: atendimento.id });
  });

  it("com busca, o motorista é quem da equipe iniciou", async () => {
    const f = await fonteLogada(BRILHO, "equipe");
    const comBusca = (await f.equipe.listarAgenda()).find(
      (item) => item.agendamento.status === "confirmado" && item.agendamento.tipoAtendimento === "com_busca",
    )!;
    const atendimento = await f.equipe.iniciar(comBusca.agendamento.id);
    expect(atendimento).toMatchObject({ etapaAtual: "a_caminho", motorista: { nome: BRILHO.equipe.nome } });
  });

  it("a equipe assume um atendimento simulado e o cliente vê a etapa que ela marcou", async () => {
    const f = await fonteLogada(BRILHO, "equipe");
    const avancado = await f.equipe.avancarEtapa(ATENDIMENTO_BRILHO_ID);

    await f.auth.entrar(BRILHO.lavaCar.id, "joao@exemplo.com", "x");
    expect((await f.atendimentos.buscar(ATENDIMENTO_BRILHO_ID)).etapaAtual).toBe(avancado.etapaAtual);
  });
});

describe("horários de hoje da demonstração", () => {
  it("conta a partir de agora, arredonda para 5 minutos e não passa da meia-noite", () => {
    const tarde = new Date(2026, 10, 28, 14, 2);
    expect(new Date(daquiA(15, tarde))).toEqual(new Date(2026, 10, 28, 14, 20));
    expect(new Date(daquiA(60, tarde))).toEqual(new Date(2026, 10, 28, 15, 5));

    const noite = new Date(2026, 10, 28, 23, 30);
    expect(new Date(daquiA(60, noite))).toEqual(new Date(2026, 10, 28, 23, 55));
    const quaseMeiaNoite = new Date(2026, 10, 28, 23, 58);
    expect(new Date(daquiA(15, quaseMeiaNoite))).toEqual(quaseMeiaNoite);
  });
});
