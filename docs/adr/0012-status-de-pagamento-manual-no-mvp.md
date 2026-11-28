# 0012. Status de pagamento da assinatura marcado manualmente pelo lava-car no MVP

Status: Substituído por [ADR-0027](0027-pagamento-na-hora-direto-ao-lava-car.md)

## Contexto

O lava-car recebe o pagamento diretamente dos clientes ([ADR-0002](0002-lava-car-recebe-pagamento-dos-clientes.md)) e a cobrança recorrente automática ficou fora do MVP. Mesmo assim, o app precisa saber se a assinatura de um cliente está ativa para liberar agendamentos.

## Decisão

O **admin do lava-car marca manualmente** cada assinatura como paga, pendente ou inadimplente no painel. O pagamento acontece fora do app (Pix, balcão etc.). O app usa esse status para permitir ou bloquear novos agendamentos.

Alternativas consideradas:

- **Link de pagamento do lava-car** (o app redireciona para o gateway do cliente): ainda exigiria marcar o status à mão, com mais complexidade — adiada.
- **Sem controle de pagamento**: o lava-car perderia a única forma de impedir uso por quem não pagou — descartada.

## Consequências

- Nada de integração com gateway no MVP; menos código e menos risco.
- Trabalho manual recorrente para o lava-car; não escala com muitos assinantes.
- O modelo de dados da assinatura deve ter um campo de status desde o início, para que a automação futura (webhook de gateway) apenas passe a preenchê-lo.
- Regras de tolerância (quantos dias de atraso ainda permitem agendar) ficam a definir.
