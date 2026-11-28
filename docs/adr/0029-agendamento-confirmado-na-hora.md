# 0029. Agendamento confirmado na hora quando há vaga

Status: Substituído por [ADR-0031](0031-agendamento-confirmado-pelo-lava-car.md)

## Contexto

Ao receber um agendamento, o lava-car poderia aprovar cada pedido manualmente ou o sistema poderia confirmá-lo sozinho com base nas regras de agenda ([ADR-0020](0020-regras-de-agenda-configuraveis-por-lava-car.md)).

## Decisão

O agendamento é **confirmado automaticamente** se o horário ainda tiver vaga e respeitar as regras de agenda do lava-car. Não há etapa de aprovação.

Alternativas consideradas:

- **Aprovação manual pelo lava-car**: dá controle, mas deixa o cliente esperando e exige alguém olhando o painel — descartada para o MVP.

## Consequências

- Experiência mais rápida para o cliente: ele sai do app sabendo o horário.
- A capacidade configurada precisa refletir a realidade, senão o lava-car recebe mais carros do que consegue atender.
- Pedidos indesejados (ex.: fora da área de busca) são tratados cancelando o agendamento, com aviso ao cliente.
