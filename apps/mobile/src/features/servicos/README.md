# servicos

Catálogo de serviços do lava-car, com preço por porte do carro.

## Como usar

```ts
const servicos = useServicos();
const preco = precoParaPorte(servico, carro.porte); // do @pimenta/shared; null = não atende esse porte
```

## Dependências

- Depende de: `services` (`servicos.listar`).
- Usado por: tela `Agendar` (passo dos serviços e total).

## Decisões relevantes

- Serviços avulsos definidos por cada lava-car: [ADR-0026](../../../../../docs/adr/0026-mvp-sem-assinatura-servicos-avulsos.md)
