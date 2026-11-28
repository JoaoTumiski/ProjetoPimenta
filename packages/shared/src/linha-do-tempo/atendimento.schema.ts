import { z } from "zod";
import { dataHoraSchema, idSchema } from "../comum/schemas";
import { ETAPAS, FLUXOS, TIPOS_ATENDIMENTO } from "./etapas";

/**
 * Atendimento em andamento: o que alimenta a linha do tempo do cliente.
 * O histórico guarda quando cada etapa começou, na ordem do fluxo (ADR-0017).
 */

export const registroEtapaSchema = z.object({
  etapa: z.enum(ETAPAS),
  em: dataHoraSchema,
});
export type RegistroEtapa = z.infer<typeof registroEtapaSchema>;

export const atendimentoSchema = z
  .object({
    id: idSchema,
    agendamentoId: idSchema,
    carroId: idSchema,
    tipoAtendimento: z.enum(TIPOS_ATENDIMENTO),
    etapaAtual: z.enum(ETAPAS),
    historico: z.array(registroEtapaSchema).min(1),
    /** Motorista da equipe do lava-car (ADR-0006). Só existe com busca. */
    motorista: z.object({ nome: z.string().trim().min(1) }).nullable(),
  })
  .superRefine((atendimento, ctx) => {
    const fluxo = FLUXOS[atendimento.tipoAtendimento];
    const etapas = atendimento.historico.map((registro) => registro.etapa);
    const esperado = fluxo.slice(0, etapas.length);

    if (etapas.some((etapa, i) => etapa !== esperado[i])) {
      ctx.addIssue({
        code: "custom",
        message: `O histórico deve seguir a ordem do fluxo "${atendimento.tipoAtendimento}" desde o início`,
        path: ["historico"],
      });
    } else if (etapas[etapas.length - 1] !== atendimento.etapaAtual) {
      ctx.addIssue({
        code: "custom",
        message: "A etapa atual deve ser a última do histórico",
        path: ["etapaAtual"],
      });
    }
  });
export type Atendimento = z.infer<typeof atendimentoSchema>;
