# 0011. Busca e entrega cobradas à parte da assinatura

Status: Aceito

## Contexto

A busca e entrega em domicílio têm custo real (motorista, combustível, tempo) e variam conforme a distância. Colocá-las dentro do preço da assinatura pesaria na margem do lava-car.

## Decisão

A assinatura cobre a lavagem. A **busca/entrega é uma taxa à parte**, por uso. Como a taxa é calculada e como o cliente a paga ficam em aberto (N6).

Alternativas consideradas:

- **Sempre inclusa**: simples de comunicar, mas o custo recai sobre o lava-car — descartada.
- **Cada lava-car define**: coerente com os planos livres ([ADR-0009](0009-planos-definidos-livremente-pelo-lava-car.md)), mas o fundador optou por uma regra única.

## Consequências

- Margem protegida e custo transparente para o cliente.
- O sistema precisa de um modelo de taxa (fixa, por distância ou por zona) e de um registro por corrida.
- O cliente enfrenta um custo extra além da mensalidade, o que pode reduzir a conversão para busca.
- Como o pagamento não passa pela plataforma ([ADR-0002](0002-lava-car-recebe-pagamento-dos-clientes.md)), a taxa será cobrada pelo lava-car; o app só registra o valor.
