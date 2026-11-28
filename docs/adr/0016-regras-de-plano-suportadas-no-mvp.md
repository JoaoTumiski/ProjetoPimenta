# 0016. Regras de plano suportadas no MVP

Status: Substituído por [ADR-0026](0026-mvp-sem-assinatura-servicos-avulsos.md)

## Contexto

Os planos são definidos livremente por cada lava-car ([ADR-0009](0009-planos-definidos-livremente-pelo-lava-car.md)), mas o sistema só consegue executar regras que foram modeladas. É preciso fixar o conjunto de regras do MVP.

## Decisão

No MVP, o plano pode combinar:

- **Pacote de N lavagens por ciclo mensal**.
- **Ilimitado com limite de frequência** (ex.: no máximo 1 lavagem por semana).
- **Preço por porte do veículo** (ex.: pequeno, médio, grande).

**Lavagens não usadas expiram** ao fim do ciclo (não acumulam).

Ficam **fora do MVP**: acúmulo de saldo, carência, pausa de assinatura, troca de plano no meio do ciclo e desconto para múltiplos carros.

## Consequências

- Escopo do motor de regras limitado e testável: contador por ciclo, janela de frequência e tabela de preço por porte.
- Expiração das sobras simplifica a contabilidade do lava-car, mas pode gerar reclamação do cliente; o lava-car deve comunicar a regra.
- Cancelamento, pausa e troca de plano não têm fluxo no app; o admin do lava-car resolve manualmente até serem implementados.
- Quando uma regra nova for incluída, será necessário um novo ADR ou uma atualização desta lista por um ADR que a substitua.
