import {
  avancarAtendimento,
  calcularOrcamento,
  ehEtapaFinal,
  iniciarAtendimento,
  carroJaTemHorario,
  codigoLavaCarSchema,
  MOTIVO_SEM_RESPOSTA,
  novoAgendamentoSchema,
  novoCarroSchema,
  ocupaVaga,
  paraDataLocal,
  pedidoExpirou,
  podeCancelar,
  recusaSchema,
  type Agendamento,
  type Atendimento,
  type Carro,
  type HorarioDisponivel,
  type ItemDaAgenda,
  type NovoAgendamento,
  type Orcamento,
  type Usuario,
} from "@pimenta/shared";
import { ErroDeNegocio, type FonteDeDados } from "../fonte-de-dados";
import { LAVA_CARS, type ClienteFicticio, type DadosDoLavaCar } from "./dados";
import { simularAtendimento } from "./simulacao-atendimento";

const HORARIOS_DO_DIA = [8, 9, 10, 11, 13, 14, 15, 16, 17];
const ANTECEDENCIA_MINIMA_MS = 2 * 60 * 60 * 1000;

export interface OpcoesFonteMock {
  /** Atraso simulado de rede, para o protótipo mostrar os estados de carregando. */
  latenciaMs?: number;
}

/**
 * Fonte de dados fictícia, em memória. Cada lava-car tem o seu "banco", e o
 * login escolhe qual está em uso e quem é o usuário, como o token faz na API
 * (ADR-0015). Cliente e equipe no mesmo celular enxergam o mesmo "banco": dá
 * para pedir como cliente e confirmar como equipe. Cada chamada devolve
 * cópias, para as telas não alterarem o "banco" sem querer. Recarregar o app
 * volta ao início.
 */
export function criarFonteMock({ latenciaMs = 400 }: OpcoesFonteMock = {}): FonteDeDados {
  const bancos = new Map(LAVA_CARS.map((dados) => [dados.lavaCar.id, copiar(dados)]));
  let sessao: { dados: DadosDoLavaCar; usuario: Usuario } | null = null;

  /**
   * Dados do lava-car da sessão, com os pedidos pendentes em dia: sem
   * resposta até 1h antes, viram recusados (ADR-0031). Na API, quem faz isso
   * é o servidor.
   */
  const banco = (): DadosDoLavaCar => {
    if (!sessao) throw new ErroDeNegocio("Entre na sua conta de novo.");
    const agora = new Date();
    for (const agendamento of todosOsAgendamentos(sessao.dados)) {
      if (pedidoExpirou(agendamento, agora)) {
        Object.assign(agendamento, { status: "recusado", motivoRecusa: MOTIVO_SEM_RESPOSTA });
      }
    }
    return sessao.dados;
  };

  /** O cliente da sessão, com os carros e agendamentos dele. */
  const doCliente = (): ClienteFicticio & { dados: DadosDoLavaCar } => {
    const dados = banco();
    const cliente = dados.clientes.find((c) => c.usuario.id === sessao?.usuario.id);
    if (!cliente) throw new ErroDeNegocio("Só clientes fazem isso.");
    return { ...cliente, dados };
  };

  /** Os dados do lava-car, desde que quem entrou seja da equipe. */
  const daEquipe = (): DadosDoLavaCar => {
    const dados = banco();
    if (sessao?.usuario.papel !== "equipe") throw new ErroDeNegocio("Só a equipe do lava-car faz isso.");
    return dados;
  };

  /** Pedido pendente que a equipe vai responder. */
  const pedidoPendente = (agendamentoId: string): Agendamento => {
    const agendamento = todosOsAgendamentos(daEquipe()).find((a) => a.id === agendamentoId);
    if (!agendamento) throw new ErroDeNegocio("Pedido não encontrado.");
    if (agendamento.status === "cancelado") throw new ErroDeNegocio("O cliente cancelou esse pedido.");
    if (agendamento.status !== "pendente") throw new ErroDeNegocio("Esse pedido já foi respondido.");
    return agendamento;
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
      // Protótipo: qualquer e-mail e senha entram. E-mail começando com "equipe"
      // entra como a equipe do lava-car; o resto, como o cliente principal.
      // Na API, o papel vem da conta (ADR-0019).
      entrar: async (lavaCarId, email, senha) => {
        if (!email.trim() || !senha) {
          throw new ErroDeNegocio("Preencha e-mail e senha.");
        }
        const dados = bancos.get(lavaCarId);
        if (!dados) {
          throw new ErroDeNegocio("Lava-car não encontrado.");
        }
        const usuario = email.trim().toLowerCase().startsWith("equipe") ? dados.equipe : dados.clientes[0]!.usuario;
        sessao = { dados, usuario };
        return responder({ usuario: { ...usuario, email: email.trim() }, token: "token-ficticio" });
      },
    },

    carros: {
      listar: async () => responder(doCliente().carros),
      adicionar: async (pedido) => {
        const { carros } = doCliente();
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
      // As vagas contam os pedidos de todos os clientes do lava-car.
      horariosDisponiveis: async (data) => responder(gerarHorarios(data, todosOsAgendamentos(banco()))),
      listarAgendamentos: async () => responder(doCliente().agendamentos),
      agendar: async (pedido) => {
        const { carros, agendamentos, dados } = doCliente();
        const novo: NovoAgendamento = validar(novoAgendamentoSchema, pedido, "Dados do agendamento inválidos.");
        const carro = carros.find((c) => c.id === novo.carroId);
        if (!carro) {
          throw new ErroDeNegocio("Carro não encontrado.");
        }
        const servicos = novo.servicoIds.map((id) => dados.servicos.find((s) => s.id === id && s.ativo));
        if (servicos.some((servico) => servico === undefined)) {
          throw new ErroDeNegocio("Um dos serviços não está mais disponível.");
        }
        const orcamento = orcar(() =>
          calcularOrcamento({
            servicos: servicos.filter((servico) => servico !== undefined),
            porte: carro.porte,
            tipoAtendimento: novo.tipoAtendimento,
            taxaBuscaDoLavaCar: dados.lavaCar.taxaBuscaCentavos,
          }),
        );
        const horario = gerarHorarios(paraDataLocal(novo.inicio), todosOsAgendamentos(dados)).find(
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
          avisos: novo.avisos,
          observacoes: novo.observacoes || null,
        };
        agendamentos.push(agendamento);
        return responder(agendamento);
      },
      cancelar: async (id) => {
        const { agendamentos, dados } = doCliente();
        const agendamento = agendamentos.find((a) => a.id === id);
        if (!agendamento) {
          throw new ErroDeNegocio("Agendamento não encontrado.");
        }
        const prazo = dados.lavaCar.prazoCancelamentoHoras;
        if (!podeCancelar(agendamento, prazo)) {
          throw new ErroDeNegocio(`Só dá para cancelar pelo app até ${prazo}h antes. Fale com o lava-car.`);
        }
        agendamento.status = "cancelado";
        return responder(agendamento);
      },
    },

    atendimentos: {
      buscar: async (id) => {
        // O cliente só vê os próprios; a equipe, todos do lava-car.
        const agendamentos =
          sessao?.usuario.papel === "equipe" ? todosOsAgendamentos(daEquipe()) : doCliente().agendamentos;
        const agendamento = agendamentos.find((a) => a.atendimentoId === id);
        if (!agendamento) {
          throw new ErroDeNegocio("Atendimento não encontrado.");
        }
        const guardado = banco().atendimentos.find((a) => a.id === id);
        return responder(guardado ?? simularAtendimento(id, agendamento));
      },
    },

    equipe: {
      listarAgenda: async () => {
        const itens: ItemDaAgenda[] = daEquipe().clientes.flatMap(({ usuario, carros, agendamentos }) =>
          agendamentos.map((agendamento) => ({
            agendamento,
            cliente: { id: usuario.id, nome: usuario.nome, telefone: usuario.telefone },
            carro: carros.find((c) => c.id === agendamento.carroId)!,
          })),
        );
        itens.sort((a, b) => a.agendamento.inicio.localeCompare(b.agendamento.inicio));
        return responder(itens);
      },
      confirmar: async (agendamentoId) => {
        const agendamento = pedidoPendente(agendamentoId);
        agendamento.status = "confirmado";
        return responder(agendamento);
      },
      recusar: async (agendamentoId, motivo) => {
        const recusa = validar(recusaSchema, { motivo }, "Escreva o motivo da recusa.");
        const agendamento = pedidoPendente(agendamentoId);
        Object.assign(agendamento, { status: "recusado", motivoRecusa: recusa.motivo });
        return responder(agendamento);
      },
      iniciar: async (agendamentoId) => {
        const dados = daEquipe();
        const agendamento = todosOsAgendamentos(dados).find((a) => a.id === agendamentoId);
        if (!agendamento) throw new ErroDeNegocio("Agendamento não encontrado.");
        const atendimento = acaoDaEquipe(() =>
          iniciarAtendimento({ id: gerarId(), agendamento, motorista: sessao?.usuario.nome ?? null }),
        );
        dados.atendimentos.push(atendimento);
        Object.assign(agendamento, { status: "em_andamento", atendimentoId: atendimento.id });
        return responder(atendimento);
      },
      avancarEtapa: async (atendimentoId) => {
        const dados = daEquipe();
        const agendamento = todosOsAgendamentos(dados).find((a) => a.atendimentoId === atendimentoId);
        if (!agendamento) throw new ErroDeNegocio("Atendimento não encontrado.");
        // Os exemplos simulados passam a ser guardados quando a equipe mexe neles.
        const atual: Atendimento =
          dados.atendimentos.find((a) => a.id === atendimentoId) ?? simularAtendimento(atendimentoId, agendamento);
        const avancado = acaoDaEquipe(() => avancarAtendimento(atual));
        dados.atendimentos = [...dados.atendimentos.filter((a) => a.id !== atendimentoId), avancado];
        if (ehEtapaFinal(avancado.tipoAtendimento, avancado.etapaAtual)) agendamento.status = "concluido";
        return responder(avancado);
      },
    },
  };
}

function todosOsAgendamentos(dados: DadosDoLavaCar): Agendamento[] {
  return dados.clientes.flatMap((cliente) => cliente.agendamentos);
}

/** As regras do shared lançam Error comum; aqui viram mensagem para quem está usando. */
function acaoDaEquipe<T>(executar: () => T): T {
  try {
    return executar();
  } catch (erro) {
    throw new ErroDeNegocio(erro instanceof Error ? erro.message : "Não foi possível fazer isso agora.");
  }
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
