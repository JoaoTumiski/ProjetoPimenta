# 0031. O lava-car confirma ou recusa cada pedido de agendamento

Status: Aceito

## Contexto

O [ADR-0029](0029-agendamento-confirmado-na-hora.md) confirmava o agendamento na hora quando havia vaga. Ao desenhar o fluxo, ficaram claros os furos de confiar só na agenda: serviços com durações muito diferentes (lavagem simples × higienização) dividem a mesma "vaga por horário"; o motorista pode estar ocupado mesmo com vaga na lavagem; o endereço pode estar fora da área de busca (P6); e imprevistos do dia (falta de funcionário, chuva, equipamento quebrado). Quem sabe se o pedido cabe é o lava-car.

## Decisão

O cliente faz um **pedido**, e o lava-car **confirma ou recusa**.

- Estados do agendamento: **pendente** (aguardando confirmação) → **confirmado** ou **recusado** (com motivo); depois, como antes, em andamento, concluído ou cancelado.
- O pedido pendente **já ocupa a vaga** do horário, para dois clientes não pedirem a mesma vaga.
- Se o lava-car **não responder até 1 hora antes do horário**, o pedido **expira**: vira recusado com o motivo "O lava-car não respondeu a tempo" e a vaga é liberada.
- O cliente pode **cancelar o pedido pendente a qualquer momento**; o prazo de cancelamento ([ADR-0020](0020-regras-de-agenda-configuraveis-por-lava-car.md)) só vale depois de confirmado.
- O **mesmo carro não pode ter dois agendamentos ativos no mesmo horário**.
- Na recusa, o lava-car informa o motivo (ex.: "Horário indisponível", "Fora da área de busca" ou texto livre). Sugerir outro horário fica para depois; o cliente faz um novo pedido.

Alternativas consideradas:

- **Confirmação automática quando há vaga** ([ADR-0029](0029-agendamento-confirmado-na-hora.md)): rápida para o cliente, mas transfere ao sistema decisões que ele não tem como tomar — substituída.
- **Pendente sem ocupar a vaga**: mais pedidos entram, mas o lava-car teria de recusar quem pediu o mesmo horário — descartada.
- **Pendente sem prazo**: o cliente poderia ficar esperando até a hora marcada — descartada.

## Consequências

- Substitui o ADR-0029.
- O lava-car precisa de uma lista de **pedidos para confirmar** (painel ou app da equipe) e de responder rápido; pedidos parados seguram vagas até expirar.
- O cliente só sabe da resposta se for avisado: o **push** quando o lava-car responder passa a ser importante. Até lá, o app mostra o status e se atualiza enquanto houver pedido pendente.
- A expiração precisa ser aplicada pelo servidor (ao consultar ou por uma tarefa periódica).
- Menos risco de excesso de carros e de busca fora da área; em troca, o agendamento deixa de ser instantâneo.
