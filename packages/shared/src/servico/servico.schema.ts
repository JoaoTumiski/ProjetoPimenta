import { z } from "zod";
import { centavosSchema, idSchema } from "../comum/schemas";
import { PORTES, type Porte } from "../veiculo/veiculo.schema";

/**
 * Serviço do catálogo de um lava-car (ADR-0026): cada lava-car define os seus,
 * com preço por porte do carro. O cliente escolhe um ou mais ao agendar.
 */

export const precoPorPorteSchema = z
  .partialRecord(z.enum(PORTES), centavosSchema)
  .refine((precos) => Object.keys(precos).length > 0, "Informe o preço de pelo menos um porte");

export const servicoSchema = z.object({
  id: idSchema,
  nome: z.string().trim().min(1),
  descricao: z.string().trim(),
  /** Porte que não aparece aqui não é atendido por esse serviço. */
  precoPorPorte: precoPorPorteSchema,
  ativo: z.boolean(),
});
export type Servico = z.infer<typeof servicoSchema>;

/** Preço do serviço para um porte, ou null se o serviço não atende esse porte. */
export function precoParaPorte(servico: Servico, porte: Porte): number | null {
  return servico.precoPorPorte[porte] ?? null;
}
