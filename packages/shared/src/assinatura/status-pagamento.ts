/**
 * Status de pagamento da assinatura, marcado manualmente pelo admin do lava-car
 * no MVP (ADR-0012). O pagamento acontece fora do app.
 *
 * A regra de tolerância (quantos dias de atraso ainda permitem agendar) está
 * em aberto (N9) e por isso não está implementada aqui.
 */

export const STATUS_PAGAMENTO = ["paga", "pendente", "inadimplente"] as const;
export type StatusPagamento = (typeof STATUS_PAGAMENTO)[number];

export const ROTULOS_STATUS_PAGAMENTO: Readonly<Record<StatusPagamento, string>> = {
  paga: "Paga",
  pendente: "Pendente",
  inadimplente: "Inadimplente",
};
