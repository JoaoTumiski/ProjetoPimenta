# 0017. Linha do tempo com etapas fixas para todos os lava-cars

Status: Aceito

## Contexto

A linha do tempo é o principal diferencial visível. Etapas personalizáveis por lava-car complicam o design do app, as notificações, a automação por GPS e os testes. A ideia original repetia "chegamos" para a origem e para a entrega.

## Decisão

Todos os lava-cars usam a **mesma lista fixa de etapas**:

**Com busca em domicílio**

1. A caminho
2. Chegamos (na origem)
3. Levando o carro
4. Na fila de espera
5. Lavando
6. Pronto
7. Entregando o carro
8. Entregue

**Cliente leva o carro:** Na fila de espera → Lavando → Pronto.

Os textos exibidos podem ser ajustados sem mudar a estrutura; o que é fixo são as etapas e a ordem.

Alternativas consideradas:

- **Etapas que o lava-car pode desligar**: pouco ganho para o custo de variações — adiada.
- **Totalmente personalizável**: máxima flexibilidade, mas complica automação e push — descartada.

## Consequências

- Design, push, automação e testes ficam simples e uniformes.
- Um lava-car com fluxo diferente (ex.: sem fila) mostrará etapas que não usa; a equipe pode avançar rapidamente por elas.
- Mudanças futuras nas etapas afetam todos os tenants ao mesmo tempo.
- Quais etapas são automáticas (GPS, check-in) continua sendo decisão separada (P2, [ADR-0007](0007-status-manual-com-automacao-parcial.md)).
