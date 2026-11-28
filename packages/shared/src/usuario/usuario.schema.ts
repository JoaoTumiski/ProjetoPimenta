import { z } from "zod";
import { idSchema } from "../comum/schemas";

/**
 * Quem usa o app. O mesmo app serve cliente e equipe do lava-car (ADR-0014,
 * ADR-0033); o papel vem da conta e decide quais telas aparecem.
 */
export const PAPEIS = ["cliente", "equipe"] as const;
export type Papel = (typeof PAPEIS)[number];

export const usuarioSchema = z.object({
  id: idSchema,
  nome: z.string().trim().min(1),
  email: z.email(),
  /** Para a equipe ligar para o cliente (ex.: motorista chegando). */
  telefone: z.string().trim().min(1).nullable(),
  papel: z.enum(PAPEIS),
});
export type Usuario = z.infer<typeof usuarioSchema>;

/** Primeiro nome, para saudações ("Olá, João!"). */
export function primeiroNome(usuario: Pick<Usuario, "nome">): string {
  return usuario.nome.trim().split(/\s+/)[0] ?? usuario.nome;
}
