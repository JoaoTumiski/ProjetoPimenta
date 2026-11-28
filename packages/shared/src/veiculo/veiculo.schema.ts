import { z } from "zod";
import { idSchema } from "../comum/schemas";

/** Porte do veículo: define o preço de cada serviço (ADR-0026). */
export const PORTES = ["pequeno", "medio", "grande"] as const;
export type Porte = (typeof PORTES)[number];

export const ROTULOS_PORTE: Readonly<Record<Porte, string>> = {
  pequeno: "Pequeno",
  medio: "Médio",
  grande: "Grande",
};

/** Placa antiga (ABC1234) ou Mercosul (ABC1D23), sem traço. */
export const placaSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z]{3}\d[A-Z0-9]\d{2}$/, "Placa inválida (use ABC1234 ou ABC1D23)");

export const carroSchema = z.object({
  id: idSchema,
  apelido: z.string().trim().min(1).nullable(),
  marca: z.string().trim().min(1),
  modelo: z.string().trim().min(1),
  cor: z.string().trim().min(1),
  placa: placaSchema,
  porte: z.enum(PORTES),
});
export type Carro = z.infer<typeof carroSchema>;

/** Dados que o cliente preenche ao cadastrar um carro (o id vem do servidor). */
export const novoCarroSchema = carroSchema.omit({ id: true });
export type NovoCarro = z.infer<typeof novoCarroSchema>;

/** Nome curto para exibir: o apelido, ou marca e modelo. */
export function nomeDoCarro(carro: Pick<Carro, "apelido" | "marca" | "modelo">): string {
  return carro.apelido ?? `${carro.marca} ${carro.modelo}`;
}
