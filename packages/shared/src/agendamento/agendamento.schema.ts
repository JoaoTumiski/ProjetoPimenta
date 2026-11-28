import { z } from "zod";
import { centavosSchema, dataHoraSchema, enderecoSchema, idSchema } from "../comum/schemas";
import { TIPOS_ATENDIMENTO } from "../linha-do-tempo/etapas";

/**
 * Agendamento de serviços avulsos (ADR-0026) num horário da agenda do
 * lava-car (ADR-0005, ADR-0020). O cliente faz um pedido e o lava-car
 * confirma ou recusa (ADR-0031). Com busca, o endereço é obrigatório e a taxa
 * fixa do lava-car entra no total (ADR-0011, ADR-0028). O pagamento é na hora
 * (ADR-0027).
 */

export const STATUS_AGENDAMENTO = [
  "pendente",
  "confirmado",
  "recusado",
  "em_andamento",
  "concluido",
  "cancelado",
] as const;
export type StatusAgendamento = (typeof STATUS_AGENDAMENTO)[number];

export const ROTULOS_STATUS_AGENDAMENTO: Readonly<Record<StatusAgendamento, string>> = {
  pendente: "Aguardando confirmação",
  confirmado: "Confirmado",
  recusado: "Recusado",
  em_andamento: "Em andamento",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

/** Status que seguram a vaga do horário: o pedido pendente também (ADR-0031). */
export const STATUS_QUE_OCUPAM_VAGA: readonly StatusAgendamento[] = ["pendente", "confirmado", "em_andamento"];

export function ocupaVaga(status: StatusAgendamento): boolean {
  return STATUS_QUE_OCUPAM_VAGA.includes(status);
}

/** Sem resposta do lava-car até esse tempo antes do horário, o pedido expira (ADR-0031). */
export const PRAZO_RESPOSTA_HORAS = 1;
export const MOTIVO_SEM_RESPOSTA = "O lava-car não respondeu a tempo.";

/** Motivos sugeridos ao lava-car na recusa (ele também pode escrever outro). */
export const MOTIVOS_RECUSA = ["Horário indisponível", "Fora da área de busca"] as const;

/**
 * Serviço como ficou no agendamento: nome e preço são copiados na hora de
 * agendar, para mudanças no catálogo não alterarem pedidos já feitos.
 */
export const itemDoAgendamentoSchema = z.object({
  servicoId: idSchema,
  nome: z.string().trim().min(1),
  precoCentavos: centavosSchema,
});
export type ItemDoAgendamento = z.infer<typeof itemDoAgendamentoSchema>;

const buscaPrecisaDeEndereco = {
  message: "Atendimento com busca precisa de endereço",
  path: ["endereco"],
};

export const agendamentoSchema = z
  .object({
    id: idSchema,
    carroId: idSchema,
    servicos: z.array(itemDoAgendamentoSchema).min(1),
    tipoAtendimento: z.enum(TIPOS_ATENDIMENTO),
    inicio: dataHoraSchema,
    status: z.enum(STATUS_AGENDAMENTO),
    endereco: enderecoSchema.nullable(),
    /** Taxa de busca copiada do lava-car; null quando o cliente leva o carro. */
    taxaBuscaCentavos: centavosSchema.nullable(),
    /** Soma dos serviços mais a taxa de busca. */
    totalCentavos: centavosSchema,
    /** Atendimento (linha do tempo) criado quando o lava-car começa o serviço. */
    atendimentoId: idSchema.nullable(),
    /** Só no recusado: por que o lava-car recusou (ou que o pedido expirou). */
    motivoRecusa: z.string().trim().min(1).nullable(),
  })
  .refine((a) => a.tipoAtendimento === "sem_busca" || a.endereco !== null, buscaPrecisaDeEndereco)
  .refine((a) => (a.status === "recusado") === (a.motivoRecusa !== null), {
    message: "Agendamento recusado precisa de motivo, e só ele tem motivo",
    path: ["motivoRecusa"],
  })
  .refine(
    (a) =>
      a.totalCentavos ===
      a.servicos.reduce((soma, item) => soma + item.precoCentavos, 0) + (a.taxaBuscaCentavos ?? 0),
    { message: "O total não bate com os serviços e a taxa", path: ["totalCentavos"] },
  );
export type Agendamento = z.infer<typeof agendamentoSchema>;

/** Um horário oferecido na agenda do lava-car para um dia. */
export const horarioDisponivelSchema = z.object({
  inicio: dataHoraSchema,
  vagas: z.number().int().nonnegative(),
});
export type HorarioDisponivel = z.infer<typeof horarioDisponivelSchema>;

/**
 * O que o app envia para criar um agendamento. Preços, taxa e total não vão
 * no pedido: o servidor calcula a partir do catálogo e do porte do carro.
 */
export const novoAgendamentoSchema = z
  .object({
    carroId: idSchema,
    servicoIds: z
      .array(idSchema)
      .min(1, "Escolha pelo menos um serviço")
      .refine((ids) => new Set(ids).size === ids.length, "Serviço repetido"),
    tipoAtendimento: z.enum(TIPOS_ATENDIMENTO),
    inicio: dataHoraSchema,
    endereco: enderecoSchema.nullable(),
  })
  .refine((a) => a.tipoAtendimento === "sem_busca" || a.endereco !== null, buscaPrecisaDeEndereco);
export type NovoAgendamento = z.infer<typeof novoAgendamentoSchema>;

/**
 * O pedido pendente o cliente cancela quando quiser. O confirmado, só dentro
 * do prazo do lava-car (ADR-0020); depois disso, fala direto com o lava-car.
 */
export function podeCancelar(
  agendamento: Pick<Agendamento, "status" | "inicio">,
  prazoCancelamentoHoras: number,
  agora: Date = new Date(),
): boolean {
  if (agendamento.status === "pendente") return true;
  if (agendamento.status !== "confirmado") return false;
  const limite = new Date(agendamento.inicio).getTime() - prazoCancelamentoHoras * 60 * 60 * 1000;
  return agora.getTime() <= limite;
}

/** Pedido ainda pendente quando falta menos de PRAZO_RESPOSTA_HORAS para o horário. */
export function pedidoExpirou(
  agendamento: Pick<Agendamento, "status" | "inicio">,
  agora: Date = new Date(),
): boolean {
  if (agendamento.status !== "pendente") return false;
  const limite = new Date(agendamento.inicio).getTime() - PRAZO_RESPOSTA_HORAS * 60 * 60 * 1000;
  return agora.getTime() >= limite;
}

/** O mesmo carro já tem agendamento ativo nesse horário? */
export function carroJaTemHorario(
  agendamentos: Pick<Agendamento, "carroId" | "inicio" | "status">[],
  carroId: string,
  inicio: string,
): boolean {
  const instante = new Date(inicio).getTime();
  return agendamentos.some(
    (a) => a.carroId === carroId && ocupaVaga(a.status) && new Date(a.inicio).getTime() === instante,
  );
}
