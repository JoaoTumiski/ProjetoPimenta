import {
  calcularOrcamento,
  codigoLavaCarSchema,
  novoAgendamentoSchema,
  novoCarroSchema,
  carroJaTemHorario,
  MOTIVO_SEM_RESPOSTA,
  MOTIVOS_RECUSA,
  ocupaVaga,
  paraDataLocal,
  pedidoExpirou,
  podeCancelar,
  type Agendamento,
  type Carro,
  type HorarioDisponivel,
  type NovoAgendamento,
  type Orcamento,
} from "@pimenta/shared";
import { ErroDeNegocio, type FonteDeDados } from "../fonte-de-dados";
import { LAVA_CARS, type DadosDoLavaCar } from "./dados";
import { simularAtendimento } from "./simulacao-atendimento";

const HORARIOS_DO_DIA = [8, 9, 10, 11, 13, 14, 15, 16, 17];
const ANTECEDENCIA_MINIMA_MS = 2 * 60 * 60 * 1000;

/** O lava-car fictício confirma sozinho o pedido depois desse tempo (ADR-0031). */
export const CONFIRMACAO_AUTOMATICA_MS = 20_000;

export interface OpcoesFonteMock {
  /** Atraso simulado de rede, para o protótipo mostrar os estados de carregando. */
  latenciaMs?: number;
}

/** A fonte fictícia mais o que só existe no protótipo: fazer o papel do lava-car. */
export interface FonteMock extends FonteDeDados {
  /** O lava-car fictício responde a um pedido pendente agora. */
  simularResposta(agendamentoId: string, resposta: "confirmar" | "recusar"): void;
}

/**
 * Fonte de dados fictícia, em memória. Cada lava-car tem o seu "banco", e o
 * login escolhe qual está em uso, como o token faz na API (ADR-0015). Cada
 * chamada devolve cópias, para as telas não alterarem o "banco" sem querer.
 * Recarregar o app volta ao início.
 */
export function criarFonteMock({ latenciaMs = 400 }: OpcoesFonteMock = {}): FonteMock {
  const bancos = new Map(LAVA_CARS.map((dados) => [dados.lavaCar.id, copiar(dados)]));
  let daSessao: DadosDoLavaCar | null = null;
  /** Quando cada pedido pendente foi visto pela primeira vez (para a confirmação automática). */
  const pendenteDesde = new Map<string, number>();

  /**
   * Dados do lava-car em que o cliente entrou, com os pedidos pendentes em
   * dia: expirados viram recusados e os antigos o lava-car fictício confirma.
   * Na API, a expiração é do servidor; a confirmação, da equipe.
   */
  const banco = (agora = Date.now()): DadosDoLavaCar => {
    if (!daSessao) throw new ErroDeNegocio("Entre na sua conta de novo.");
    for (const agendamento of daSessao.agendamentos) {
      if (agendamento.status !== "pendente") continue;
      if (pedidoExpirou(agendamento, new Date(agora))) {
        Object.assign(agendamento, { status: "recusado", motivoRecusa: MOTIVO_SEM_RESPOSTA });
        continue;
      }
      const desde = pendenteDesde.get(agendamento.id) ?? agora;
      pendenteDesde.set(agendamento.id, desde);
      if (agora - desde >= CONFIRMACAO_AUTOMATICA_MS) agendamento.status = "confirmado";
    }
    return daSessao;
  };

  const responder = <T>(valor: T): Promise<T> =>
    new Promise((resolve) => setTimeout(() => resolve(copiar(valor)), latenciaMs));

  return {
    lavaCar: {
      buscarPorCodigo: (codigo) => {
        const normalizado = codigoLavaCarSchema.safeParse(codigo);
        const encontrado = normalizado.success
          ? [...bancos.values()].find((dados) => dados.lavaCar.codigo === normalizado.data)
          : undefined;
        return responder(encontrado?.lavaCar ?? null);
      },
    },

    auth: {
      // Protótipo: aceita qualquer e-mail e senha preenchidos (ADR-0019 entra com a API).
      entrar: async (lavaCarId, email, senha) => {
        if (!email.trim() || !senha) {
          throw new ErroDeNegocio("Preencha e-mail e senha.");
        }
        const dados = bancos.get(lavaCarId);
        if (!dados) {
          throw new ErroDeNegocio("Lava-car não encontrado.");
        }
        daSessao = dados;
        return responder({ cliente: { ...dados.cliente, email: email.trim() }, token: "token-ficticio" });
      },
    },

    carros: {
      listar: async () => responder(banco().carros),
      adicionar: async (pedido) => {
        const { carros } = banco();
        const novo = validar(novoCarroSchema, pedido, "Dados do carro inválidos.");
        if (carros.some((c) => c.placa === novo.placa)) {
          throw new ErroDeNegocio("Você já cadastrou um carro com essa placa.");
        }
        const carro: Carro = { id: gerarId(), ...novo };
        carros.push(carro);
        return responder(carro);
      },
    },

    servicos: { listar: async () => responder(banco().servicos.filter((servico) => servico.ativo)) },

    agenda: {
      horariosDisponiveis: async (data) => responder(gerarHorarios(data, banco().agendamentos)),
      listarAgendamentos: async () => responder(banco().agendamentos),
      agendar: async (pedido) => {
        const { carros, servicos: catalogo, agendamentos, lavaCar } = banco();
        const novo: NovoAgendamento = validar(novoAgendamentoSchema, pedido, "Dados do agendamento inválidos.");
        const carro = carros.find((c) => c.id === novo.carroId);
        if (!carro) {
          throw new ErroDeNegocio("Carro não encontrado.");
        }
        const servicos = novo.servicoIds.map((id) => catalogo.find((s) => s.id === id && s.ativo));
        if (servicos.some((servico) => servico === undefined)) {
          throw new ErroDeNegocio("Um dos serviços não está mais disponível.");
        }
        const orcamento = orcar(() =>
          calcularOrcamento({
            servicos: servicos.filter((servico) => servico !== undefined),
            porte: carro.porte,
            tipoAtendimento: novo.tipoAtendimento,
            taxaBuscaDoLavaCar: lavaCar.taxaBuscaCentavos,
          }),
        );
        const horario = gerarHorarios(paraDataLocal(novo.inicio), agendamentos).find(
          (h) => h.inicio === novo.inicio,
        );
        if (!horario || horario.vagas === 0) {
          throw new ErroDeNegocio("Esse horário não está mais disponível.");
        }
        if (carroJaTemHorario(agendamentos, carro.id, novo.inicio)) {
          throw new ErroDeNegocio("Esse carro já tem um pedido nesse horário.");
        }

        const agendamento: Agendamento = {
          id: gerarId(),
          carroId: carro.id,
          servicos: orcamento.itens,
          tipoAtendimento: novo.tipoAtendimento,
          inicio: novo.inicio,
          status: "pendente",
          endereco: novo.endereco,
          taxaBuscaCentavos: orcamento.taxaBuscaCentavos,
          totalCentavos: orcamento.totalCentavos,
          atendimentoId: null,
          motivoRecusa: null,
        };
        agendamentos.push(agendamento);
        return responder(agendamento);
      },
      cancelar: async (id) => {
        const { agendamentos, lavaCar } = banco();
        const agendamento = agendamentos.find((a) => a.id === id);
        if (!agendamento) {
          throw new ErroDeNegocio("Agendamento não encontrado.");
        }
        if (!podeCancelar(agendamento, lavaCar.prazoCancelamentoHoras)) {
          throw new ErroDeNegocio(
            `Só dá para cancelar pelo app até ${lavaCar.prazoCancelamentoHoras}h antes. Fale com o lava-car.`,
          );
        }
        agendamento.status = "cancelado";
        return responder(agendamento);
      },
    },

    atendimentos: {
      buscar: async (id) => {
        const agendamento = banco().agendamentos.find((a) => a.atendimentoId === id);
        if (!agendamento) {
          throw new ErroDeNegocio("Atendimento não encontrado.");
        }
        return responder(simularAtendimento(id, agendamento));
      },
    },

    simularResposta: (agendamentoId, resposta) => {
      const agendamento = banco().agendamentos.find((a) => a.id === agendamentoId);
      if (agendamento?.status !== "pendente") return;
      Object.assign(
        agendamento,
        resposta === "confirmar"
          ? { status: "confirmado" }
          : { status: "recusado", motivoRecusa: MOTIVOS_RECUSA[0] },
      );
    },
  };
}

/** O cálculo do shared lança Error comum; aqui ele vira mensagem para o cliente. */
function orcar(calcular: () => Orcamento): Orcamento {
  try {
    return calcular();
  } catch (erro) {
    throw new ErroDeNegocio(erro instanceof Error ? erro.message : "Não foi possível calcular o valor.");
  }
}

/** O pedaço de um schema zod que o mock usa (o app não depende do zod direto). */
interface SchemaValidavel<T> {
  safeParse(valor: unknown): { success: true; data: T } | { success: false; error: { issues: { message: string }[] } };
}

/** Valida o pedido com o mesmo schema que a API vai usar; o primeiro erro vira mensagem para o cliente. */
function validar<T>(schema: SchemaValidavel<T>, pedido: unknown, mensagemPadrao: string): T {
  const resultado = schema.safeParse(pedido);
  if (!resultado.success) {
    throw new ErroDeNegocio(resultado.error.issues[0]?.message ?? mensagemPadrao);
  }
  return resultado.data;
}

/**
 * Horários de um dia com vagas fictícias (2 por horário), descontando os já
 * pedidos que ocupam vaga (pendentes também, ADR-0031) e respeitando 2 horas de antecedência (regra de agenda, ADR-0020).
 */
function gerarHorarios(data: string, agendamentos: Agendamento[], agora = Date.now()): HorarioDisponivel[] {
  const [ano, mes, dia] = data.split("-").map(Number) as [number, number, number];
  return HORARIOS_DO_DIA.map((hora) => new Date(ano, mes - 1, dia, hora))
    .filter((inicio) => inicio.getTime() - agora >= ANTECEDENCIA_MINIMA_MS)
    .map((inicio) => {
      const iso = inicio.toISOString();
      const ocupadas = agendamentos.filter((a) => a.inicio === iso && ocupaVaga(a.status)).length;
      const vagasBase = inicio.getHours() === 13 ? 0 : 2; // 13h lotado, para mostrar o estado
      return { inicio: iso, vagas: Math.max(0, vagasBase - ocupadas) };
    });
}

/** Cópia profunda (os dados são JSON puro; evita depender de structuredClone no Hermes). */
function copiar<T>(valor: T): T {
  return JSON.parse(JSON.stringify(valor)) as T;
}

/** uuid v4 suficiente para dados fictícios (não usar fora do mock). */
function gerarId(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}
