# linha-do-tempo

Acompanhamento do atendimento estilo iFood: em que etapa o carro está.

## Como usar

```tsx
const atendimento = useAtendimento(atendimentoId); // consulta a cada 3 s até a etapa final
<CartaoAtendimentoAtual atendimento={atendimento.data} carro={carro} onPress={abrir} />
<LinhaDoTempoVertical atendimento={atendimento.data} />  // etapas feitas, atual (pulsando) e próximas
<BarraProgresso valor={0.5} />
```

As etapas, os fluxos com e sem busca, os rótulos e o progresso vêm do `@pimenta/shared`.

## Dependências

- Depende de: `services` (`atendimentos.buscar`), `@pimenta/shared` (`FLUXOS`, `ROTULOS_ETAPA`, `progresso`, `ehEtapaFinal`).
- Usado por: telas `Inicio` e `Atendimento`.

## Decisões relevantes

- Etapas fixas para todos os lava-cars: [ADR-0017](../../../../../docs/adr/0017-linha-do-tempo-fixa-para-todos.md)
- Consulta repetida no lugar de tempo real, com push depois: [ADR-0022](../../../../../docs/adr/0022-hospedagem-e-servicos-de-infraestrutura.md)
- A tela na tela de bloqueio (Live Activity) exige app nativo e push; fica para depois da API.
