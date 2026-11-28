import { z } from "zod";

/**
 * Peças de schema reaproveitadas pelos domínios.
 * Os contratos usam zod para que app, web e API validem do mesmo jeito.
 */

export const idSchema = z.uuid();

/** Data e hora em ISO 8601 com fuso, como trafega no JSON (ex.: "2026-12-01T14:00:00-03:00"). */
export const dataHoraSchema = z.iso.datetime({ offset: true });

/** Data sem hora (ex.: "2026-12-01"). */
export const dataSchema = z.iso.date();

/** Dinheiro sempre em centavos inteiros, para não ter erro de arredondamento. */
export const centavosSchema = z.number().int().nonnegative();

export const corHexSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Cor deve estar no formato #RRGGBB");

/** Ponto no mapa (graus decimais, WGS 84, como o GPS do celular devolve). */
export const coordenadasSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});
export type Coordenadas = z.infer<typeof coordenadasSchema>;

export const enderecoSchema = z.object({
  logradouro: z.string().trim().min(1),
  numero: z.string().trim().min(1),
  complemento: z.string().trim().optional(),
  bairro: z.string().trim().min(1),
  cidade: z.string().trim().min(1),
  cep: z.string().regex(/^\d{8}$/, "CEP deve ter 8 dígitos, sem traço").optional(),
  referencia: z.string().trim().optional(),
  /** Do GPS do celular, quando o cliente usa "minha localização" (ADR-0030). */
  localizacao: coordenadasSchema.optional(),
});
export type Endereco = z.infer<typeof enderecoSchema>;

/**
 * Dia (AAAA-MM-DD) de uma data e hora ISO, no fuso de quem chama.
 * Não use `iso.slice(0, 10)`: isso dá o dia em UTC, que à noite já é o dia seguinte.
 */
export function paraDataLocal(iso: string): string {
  const d = new Date(iso);
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

/** Formata centavos como valor em reais (ex.: 4990 → "R$ 49,90"). */
export function formatarCentavos(centavos: number): string {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
