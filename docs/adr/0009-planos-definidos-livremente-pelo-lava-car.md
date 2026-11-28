# 0009. Planos e catálogo definidos livremente por cada lava-car

Status: Substituído por [ADR-0026](0026-mvp-sem-assinatura-servicos-avulsos.md)

## Contexto

Cada lava-car tem serviços, preços e estratégia comercial diferentes: um prefere pacote de lavagens, outro ilimitado com limite de frequência, outro mistura serviços. A venda é customizada.

## Decisão

A plataforma **não impõe um modelo de plano**. O lava-car cadastra seus serviços e monta seus planos (serviços inclusos, quantidade ou frequência, preço e regras). O sistema executa as regras configuradas.

Alternativas consideradas:

- **Somente pacote de N lavagens**: simples de controlar, porém restritivo — descartada.
- **Somente ilimitado com regra**: atrativo, mas arriscado para o lava-car — descartada.

## Consequências

- Maior valor de venda e adaptação a cada cliente.
- O modelo de dados e o motor de regras ficam mais complexos: precisamos de uma representação flexível de plano e de contagem de uso. Os limites do que será configurável estão em aberto (N7).
- Aumenta a superfície de teste: muitas combinações de regras.
- Risco de o lava-car montar um plano inviável financeiramente; a plataforma pode oferecer modelos prontos como ponto de partida.
