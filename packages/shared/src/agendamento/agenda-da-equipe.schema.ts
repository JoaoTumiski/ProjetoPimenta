import { z } from "zod";
import { usuarioSchema } from "../usuario/usuario.schema";
import { carroSchema } from "../veiculo/veiculo.schema";
import { agendamentoSchema } from "./agendamento.schema";

/**
 * Um agendamento como a equipe vê: com o cliente (nome e telefone) e o carro,
 * para confirmar o pedido e atender sem abrir outra tela (ADR-0031).
 */
export const itemDaAgendaSchema = z.object({
  agendamento: agendamentoSchema,
  cliente: usuarioSchema.pick({ id: true, nome: true, telefone: true }),
  carro: carroSchema,
});
export type ItemDaAgenda = z.infer<typeof itemDaAgendaSchema>;

/** O que a equipe envia ao recusar um pedido. */
export const recusaSchema = z.object({
  motivo: z.string().trim().min(1, "Escreva o motivo da recusa").max(200, "Use até 200 caracteres"),
});
export type Recusa = z.infer<typeof recusaSchema>;
