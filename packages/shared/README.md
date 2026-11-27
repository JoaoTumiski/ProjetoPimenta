# @pimenta/shared

Tipos e regras de domínio usados por mais de uma aplicação (API, web e app). Aqui fica o que precisa ser **igual em todo lugar**, como a ordem das etapas da linha do tempo.

## O que tem aqui

| Pasta | Conteúdo | Decisão |
|-------|----------|---------|
| `src/linha-do-tempo/` | Etapas fixas, fluxos `com_busca` e `sem_busca`, rótulos, próxima etapa e progresso da barra | [ADR-0017](../../docs/adr/0017-linha-do-tempo-fixa-para-todos.md) |
| `src/assinatura/` | Status de pagamento da assinatura (`paga`, `pendente`, `inadimplente`) | [ADR-0012](../../docs/adr/0012-status-de-pagamento-manual-no-mvp.md) |

## Como usar

```ts
import { proximaEtapa, progresso, ROTULOS_ETAPA } from "@pimenta/shared";

proximaEtapa("com_busca", "lavando"); // "pronto"
progresso("sem_busca", "lavando");    // 0.666...
ROTULOS_ETAPA.na_fila;                // "Na fila de espera"
```

## Decisões deste pacote

- **Pacote interno sem build:** o `exports` aponta direto para `src/index.ts`. Quem consome (Next, Expo, API) compila o TypeScript. Evita um passo de build e um modo "watch" durante o desenvolvimento. Se algum consumidor não conseguir compilar, a alternativa é gerar `dist/` com `tsc`.
- **Só regra pura:** nada de acesso a banco, HTTP ou framework aqui. Isso mantém o pacote utilizável no app, na web e na API.
- **Não implementado de propósito:** tolerância de atraso no pagamento (N9) e etapas automáticas (P2), que ainda estão em aberto.

## Comandos

```bash
pnpm --filter @pimenta/shared test
pnpm --filter @pimenta/shared typecheck
```

Os testes ficam em `tests/`, espelhando `src/`.
