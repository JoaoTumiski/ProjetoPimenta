import type { TipoAtendimento } from "../linha-do-tempo/etapas";
import { precoParaPorte, type Servico } from "../servico/servico.schema";
import type { Porte } from "../veiculo/veiculo.schema";
import type { ItemDoAgendamento } from "./agendamento.schema";

export interface Orcamento {
  itens: ItemDoAgendamento[];
  subtotalCentavos: number;
  /** null quando o cliente leva o carro. */
  taxaBuscaCentavos: number | null;
  totalCentavos: number;
}

/**
 * Valor de um agendamento: os serviços pelo porte do carro, mais a taxa de
 * busca quando houver. O app usa para mostrar o total antes de confirmar e a
 * API usa a mesma conta para gravar o agendamento.
 *
 * Lança erro se algum serviço não atende o porte ou se a busca foi pedida a
 * um lava-car que não faz busca (taxa null).
 */
export function calcularOrcamento({
  servicos,
  porte,
  tipoAtendimento,
  taxaBuscaDoLavaCar,
}: {
  servicos: Servico[];
  porte: Porte;
  tipoAtendimento: TipoAtendimento;
  taxaBuscaDoLavaCar: number | null;
}): Orcamento {
  const itens = servicos.map((servico) => {
    const preco = precoParaPorte(servico, porte);
    if (preco === null) {
      throw new Error(`O serviço "${servico.nome}" não atende esse porte de carro.`);
    }
    return { servicoId: servico.id, nome: servico.nome, precoCentavos: preco };
  });

  let taxaBuscaCentavos: number | null = null;
  if (tipoAtendimento === "com_busca") {
    if (taxaBuscaDoLavaCar === null) {
      throw new Error("Este lava-car não faz busca e entrega.");
    }
    taxaBuscaCentavos = taxaBuscaDoLavaCar;
  }

  const subtotalCentavos = itens.reduce((soma, item) => soma + item.precoCentavos, 0);
  return { itens, subtotalCentavos, taxaBuscaCentavos, totalCentavos: subtotalCentavos + (taxaBuscaCentavos ?? 0) };
}
