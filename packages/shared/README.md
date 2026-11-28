# @pimenta/shared

Tipos e regras de domínio usados por mais de uma aplicação (API, web e app). Aqui fica o que precisa ser **igual em todo lugar**, como a ordem das etapas da linha do tempo.

## O que tem aqui

| Pasta | Conteúdo | Decisão |
|-------|----------|---------|
| `src/comum/` | Peças de schema reaproveitadas: id (uuid), data e hora ISO, centavos, cor hex, endereço; `formatarCentavos` e datas em português (`formatarDiaEHora`, `formatarData`...) | — |
| `src/lava-car/` | Lava-car (tenant) com tema (cores e logo), código curto de entrada e taxa fixa de busca | [ADR-0014](../../docs/adr/0014-app-nativo-unico-com-tema-por-tenant.md), [ADR-0021](../../docs/adr/0021-entrada-no-lava-car-por-link-qr-e-codigo.md), [ADR-0028](../../docs/adr/0028-taxa-de-busca-fixa-por-lava-car.md) |
| `src/veiculo/` | Carro, placa (antiga ou Mercosul), porte e o pedido de novo carro; `nomeDoCarro` | [ADR-0026](../../docs/adr/0026-mvp-sem-assinatura-servicos-avulsos.md) |
| `src/servico/` | Serviço do catálogo do lava-car com preço por porte; `precoParaPorte` | [ADR-0026](../../docs/adr/0026-mvp-sem-assinatura-servicos-avulsos.md) |
| `src/agendamento/` | Agendamento com os serviços (preço copiado), taxa e total, avisos do carro e observações; horário disponível; pedido de novo agendamento; `calcularOrcamento` | [ADR-0005](../../docs/adr/0005-agendamento-de-horario.md), [ADR-0026](../../docs/adr/0026-mvp-sem-assinatura-servicos-avulsos.md), [ADR-0028](../../docs/adr/0028-taxa-de-busca-fixa-por-lava-car.md) |
| `src/linha-do-tempo/` | Etapas fixas, fluxos `com_busca` e `sem_busca`, rótulos, próxima etapa e progresso da barra; atendimento com histórico de etapas | [ADR-0017](../../docs/adr/0017-linha-do-tempo-fixa-para-todos.md) |

## Contratos (schemas zod)

Cada domínio exporta um schema zod (`servicoSchema`, `carroSchema`...) e o tipo inferido dele (`Servico`, `Carro`...). É o **contrato** entre app, web e API:

- a API valida o que recebe e o que devolve com esses schemas;
- o app usa os mesmos tipos, e os dados fictícios do protótipo seguem o mesmo formato;
- uma regra que vale em todo lugar fica no schema (ex.: o total do agendamento é a soma dos serviços mais a taxa; histórico da linha do tempo segue a ordem do fluxo).
- uma conta que app e API fazem igual também fica aqui: `calcularOrcamento` mostra o total no app e é a mesma que a API usa para gravar o agendamento.

Convenções: dinheiro em **centavos inteiros**, datas em **ISO 8601** (com fuso), ids **uuid**, campo opcional vindo do banco como `null`.

## Como usar

```ts
import { proximaEtapa, progresso, ROTULOS_ETAPA } from "@pimenta/shared";

proximaEtapa("com_busca", "lavando"); // "pronto"
progresso("sem_busca", "lavando");    // 0.666...
ROTULOS_ETAPA.na_fila;                // "Na fila de espera"
```

## Decisões deste pacote

- **Pacote interno sem build:** o `exports` aponta direto para `src/index.ts`. Quem consome (Next, Expo, API) compila o TypeScript. Evita um passo de build e um modo "watch" durante o desenvolvimento. Se algum consumidor não conseguir compilar, a alternativa é gerar `dist/` com `tsc`.
- **Só regra pura:** nada de acesso a banco, HTTP ou framework aqui (a única dependência é o `zod`). Isso mantém o pacote utilizável no app, na web e na API.
- **Não implementado de propósito:** planos e assinatura ([ADR-0026](../../docs/adr/0026-mvp-sem-assinatura-servicos-avulsos.md)), pagamento ([ADR-0027](../../docs/adr/0027-pagamento-na-hora-direto-ao-lava-car.md)), etapas automáticas (P2) e localização no mapa (T4). O endereço tem latitude e longitude opcionais, vindas do GPS do celular ([ADR-0030](../../docs/adr/0030-endereco-de-busca-pela-localizacao-do-celular.md)).

## Comandos

```bash
pnpm --filter @pimenta/shared test
pnpm --filter @pimenta/shared typecheck
```

Os testes ficam em `tests/`, espelhando `src/`.
