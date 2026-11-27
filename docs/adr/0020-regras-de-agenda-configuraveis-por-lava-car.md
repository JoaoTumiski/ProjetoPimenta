# 0020. Regras de agenda configuráveis por lava-car

Status: Aceito

## Contexto

O uso da assinatura é por agendamento ([ADR-0005](0005-agendamento-de-horario.md)). Cada lava-car tem uma capacidade e um ritmo diferentes: quantos carros lavam por hora, quanta antecedência precisam, e até quando aceitam cancelar.

## Decisão

Cada lava-car configura suas **regras de agenda**:

- horários de funcionamento e de atendimento;
- capacidade de carros por horário;
- antecedência mínima para agendar;
- prazo para cancelar ou remarcar.

A plataforma aplica essas regras ao receber um agendamento.

Alternativas consideradas:

- **Regras fixas para todos**: mais simples, mas não serve a operações diferentes — descartada.
- **Só horários livres, sem capacidade**: o lava-car administraria à mão e correria risco de excesso de agendamentos — descartada.

## Consequências

- A agenda respeita a realidade de cada operação, coerente com o white-label.
- Mais telas e validações no painel admin e mais combinações para testar.
- Será preciso definir padrões razoáveis para o lava-car começar sem configurar tudo.
- A capacidade de busca em domicílio pode precisar de limite próprio (motoristas disponíveis); fica para o detalhamento (P6).
