import type {
  Agendamento,
  Atendimento,
  Carro,
  HorarioDisponivel,
  ItemDaAgenda,
  LavaCar,
  NovoAgendamento,
  NovoCarro,
  Servico,
  Usuario,
} from "@pimenta/shared";

/**
 * Contrato da camada de dados do app.
 *
 * As telas e hooks só conhecem esta interface. Hoje quem a implementa é a
 * fonte fictícia (services/mock); quando a API existir, uma fonte HTTP
 * implementa a mesma interface e as telas não mudam.
 *
 * Os tipos vêm do @pimenta/shared, os mesmos que a API vai validar.
 */
export interface FonteDeDados {
  lavaCar: {
    /** null quando nenhum lava-car tem esse código. */
    buscarPorCodigo(codigo: string): Promise<LavaCar | null>;
  };
  auth: {
    /** O login é por lava-car: o mesmo e-mail pode ser cliente de dois lava-cars (ADR-0015, ADR-0021). */
    entrar(lavaCarId: string, email: string, senha: string): Promise<Sessao>;
  };
  carros: {
    listar(): Promise<Carro[]>;
    adicionar(novo: NovoCarro): Promise<Carro>;
  };
  servicos: {
    /** Catálogo ativo do lava-car (ADR-0026). */
    listar(): Promise<Servico[]>;
  };
  agenda: {
    /** Horários de um dia (data no formato AAAA-MM-DD). */
    horariosDisponiveis(data: string): Promise<HorarioDisponivel[]>;
    listarAgendamentos(): Promise<Agendamento[]>;
    /** Cria um pedido pendente que o lava-car confirma ou recusa (ADR-0031); o servidor calcula preços e total. */
    agendar(novo: NovoAgendamento): Promise<Agendamento>;
    /** Cancela dentro do prazo do lava-car (ADR-0020); fora dele, ErroDeNegocio. */
    cancelar(id: string): Promise<Agendamento>;
  };
  atendimentos: {
    buscar(id: string): Promise<Atendimento>;
  };
  /** O que só a equipe do lava-car faz (ADR-0031). Chamado por quem não é da equipe, dá erro. */
  equipe: {
    /** Agendamentos de todos os clientes do lava-car, com cliente e carro, em ordem de horário. */
    listarAgenda(): Promise<ItemDaAgenda[]>;
    confirmar(agendamentoId: string): Promise<Agendamento>;
    recusar(agendamentoId: string, motivo: string): Promise<Agendamento>;
    /** Começa a linha do tempo de um agendamento confirmado (ADR-0007). */
    iniciar(agendamentoId: string): Promise<Atendimento>;
    /** Próxima etapa; na última, o agendamento vira concluído. */
    avancarEtapa(atendimentoId: string): Promise<Atendimento>;
  };
}

/** Quem entrou: o papel decide se o app mostra as telas do cliente ou da equipe. */
export interface Sessao {
  usuario: Usuario;
  token: string;
}

/** Erro que pode ser mostrado ao cliente como está (ex.: "Esse horário não está mais disponível"). */
export class ErroDeNegocio extends Error {
  override name = "ErroDeNegocio";
}

/** Texto para mostrar ao cliente: a mensagem do erro de negócio ou uma genérica. */
export function mensagemDeErro(erro: unknown): string | null {
  if (!erro) return null;
  if (erro instanceof ErroDeNegocio) return erro.message;
  return "Algo deu errado. Tente de novo em instantes.";
}
