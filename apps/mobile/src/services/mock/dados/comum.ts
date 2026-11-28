import { calcularOrcamento, type Agendamento, type Carro, type LavaCar, type Servico, type Usuario } from "@pimenta/shared";

/**
 * Peças comuns dos dados fictícios. Cada lava-car (tenant) tem os seus
 * dados, como na API: o cliente só vê o que é do lava-car em que entrou.
 * As datas são relativas a hoje, para o protótipo sempre parecer atual.
 */
export interface ClienteFicticio {
  usuario: Usuario;
  carros: Carro[];
  agendamentos: Agendamento[];
}

export interface DadosDoLavaCar {
  lavaCar: LavaCar;
  /** Quem entra como equipe (e-mail começando com "equipe"). */
  equipe: Usuario;
  servicos: Servico[];
  /** O primeiro é quem entra como cliente no protótipo; os outros dão movimento à agenda da equipe. */
  clientes: ClienteFicticio[];
}

const hoje = new Date();

/** Data (AAAA-MM-DD) a N dias de hoje. */
export function dataRelativa(dias: number): string {
  const d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + dias);
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

/** Data e hora ISO a N dias de hoje, na hora local informada. */
export function dataHoraRelativa(dias: number, hora: number, minuto = 0): string {
  return new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + dias, hora, minuto).toISOString();
}

/** Data e hora ISO de N minutos atrás (para um atendimento que já começou). */
export function minutosAtras(minutos: number): string {
  return new Date(hoje.getTime() - minutos * 60 * 1000).toISOString();
}

/** Serviços, taxa e total de um agendamento fictício, pela mesma conta do app e da API. */
export function valores(
  lavaCar: LavaCar,
  carro: Carro,
  servicos: Servico[],
  tipoAtendimento: Agendamento["tipoAtendimento"],
): Pick<Agendamento, "servicos" | "taxaBuscaCentavos" | "totalCentavos"> {
  const orcamento = calcularOrcamento({
    servicos,
    porte: carro.porte,
    tipoAtendimento,
    taxaBuscaDoLavaCar: lavaCar.taxaBuscaCentavos,
  });
  return {
    servicos: orcamento.itens,
    taxaBuscaCentavos: orcamento.taxaBuscaCentavos,
    totalCentavos: orcamento.totalCentavos,
  };
}
