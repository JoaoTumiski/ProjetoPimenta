# 0027. Pagamento do serviço na hora, direto ao lava-car

Status: Aceito

## Contexto

Sem assinatura ([ADR-0026](0026-mvp-sem-assinatura-servicos-avulsos.md)), deixa de existir o status de pagamento mensal marcado pelo lava-car ([ADR-0012](0012-status-de-pagamento-manual-no-mvp.md)). O cliente paga por agendamento. O dinheiro continua indo direto para o lava-car ([ADR-0002](0002-lava-car-recebe-pagamento-dos-clientes.md)).

## Decisão

O cliente **paga na hora do atendimento, direto ao lava-car** (Pix, cartão ou dinheiro), fora do app. O app **mostra o valor total** (serviços + taxa de busca) antes de confirmar e no resumo do agendamento, mas não processa pagamento.

Alternativas consideradas:

- **Pagamento no app (Pix ou cartão)**: melhor experiência, mas exige gateway, conta de cada lava-car e repasse por tenant — adiada.
- **Pagamento antecipado obrigatório**: reduz faltas, mas depende do gateway — adiada.

## Consequências

- Substitui o ADR-0012. Nada de integração de pagamento no MVP.
- O lava-car corre o risco de falta (cliente agenda e não aparece); regras de cancelamento ([ADR-0020](0020-regras-de-agenda-configuraveis-por-lava-car.md)) e, no futuro, sinal antecipado ajudam a mitigar.
- O valor mostrado no app é uma estimativa combinada; ajustes no local (ex.: carro muito sujo) ficam entre cliente e lava-car até haver fluxo para isso.
