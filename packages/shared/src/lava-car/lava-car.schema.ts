import { z } from "zod";
import { centavosSchema, corHexSchema, idSchema } from "../comum/schemas";

/**
 * Lava-car (tenant) visto pelo app: só o necessário para identificar e
 * aplicar a marca. O tema é carregado em tempo de execução (ADR-0014).
 */

export const temaLavaCarSchema = z.object({
  corPrimaria: corHexSchema,
  /** Cor do texto sobre a cor primária (botões, cabeçalhos). */
  corSobrePrimaria: corHexSchema,
  logoUrl: z.url().nullable(),
});
export type TemaLavaCar = z.infer<typeof temaLavaCarSchema>;

/** Código curto que o cliente digita para entrar no lava-car (ADR-0021). */
export const codigoLavaCarSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9]{4,8}$/, "O código tem de 4 a 8 letras ou números");

export const lavaCarSchema = z.object({
  id: idSchema,
  nome: z.string().trim().min(1),
  codigo: codigoLavaCarSchema,
  cidade: z.string().trim().min(1),
  telefone: z.string().trim().min(1).nullable(),
  /** Taxa fixa de busca e entrega (ADR-0028); null = o lava-car não faz busca. */
  taxaBuscaCentavos: centavosSchema.nullable(),
  /** Até quantas horas antes do horário o cliente pode cancelar pelo app (ADR-0020). */
  prazoCancelamentoHoras: z.number().int().nonnegative(),
  tema: temaLavaCarSchema,
});
export type LavaCar = z.infer<typeof lavaCarSchema>;
