# carros

Carros do cliente. O porte de cada carro define o preço dos serviços.

## Como usar

```ts
const carros = useCarros();
const adicionar = useAdicionarCarro(); // adicionar.mutate(novoCarro) — valide antes com novoCarroSchema
```

Componentes: `CartaoCarro` (nome, cor, placa, porte) e `EscolhaPorte` (pequeno, médio ou grande, com exemplos de carro).

## Dependências

- Depende de: `services`, `@pimenta/shared` (`novoCarroSchema`, `nomeDoCarro`, `ROTULOS_PORTE`).
- Usado por: telas `Carros`, `NovoCarro`, `Agendar`, `Inicio` e `DetalheAgendamento`.

## Decisões relevantes

- Vários carros por cliente, preço por porte: [ADR-0026](../../../../../docs/adr/0026-mvp-sem-assinatura-servicos-avulsos.md)
