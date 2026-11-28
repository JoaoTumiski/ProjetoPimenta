# 0013. Um cliente pode ter vários carros, e a assinatura é por carro

Status: Substituído por [ADR-0026](0026-mvp-sem-assinatura-servicos-avulsos.md)

## Contexto

Famílias e pequenos empresários costumam ter mais de um carro. O preço depende do porte do veículo ([ADR-0016](0016-regras-de-plano-suportadas-no-mvp.md)), e saldo de lavagens compartilhado entre carros dificulta o controle do lava-car.

## Decisão

Um cliente pode cadastrar **vários carros**, e cada **assinatura pertence a um carro** (placa, porte). O saldo e o uso de lavagens são contados por assinatura.

Alternativas consideradas:

- **Plano por cliente, usável em qualquer carro**: o preço não acompanha o porte do veículo e o saldo vira uma disputa interna — descartada.
- **Um carro por cliente**: mais simples, mas trava clientes com mais de um carro — descartada.

## Consequências

- Preço e regras ficam coerentes com o porte do veículo; uso rastreável por placa.
- Modelo de dados: cliente 1:N carros, carro 1:N assinaturas (histórico), assinatura ligada a um plano.
- O cliente com dois carros paga dois planos; pode ser necessário desconto para múltiplos carros (ideia para depois).
- Trocar o carro da assinatura (cliente vendeu o carro) precisa de um fluxo.
