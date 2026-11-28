# services

Camada de dados do app. As telas e os hooks só conhecem a interface `FonteDeDados`; hoje quem a implementa é a fonte fictícia, e a fonte da API vai implementar a mesma interface.

## Como usar

```ts
import { chaves, fonteDeDados, mensagemDeErro } from "../services";

useQuery({ queryKey: chaves.carros, queryFn: () => fonteDeDados.carros.listar() });
mensagemDeErro(erro); // a mensagem de um ErroDeNegocio, ou uma genérica
```

- `fonte-de-dados.ts`: a interface, `Sessao`, `ErroDeNegocio`, `mensagemDeErro`.
- `consultas.ts`: as chaves do TanStack Query (num lugar só, para invalidar sem erro de digitação) e o cliente de consultas.
- `index.ts`: **o único ponto de troca** da fonte e as `ferramentasDoPrototipo` (atalhos de login, recomeçar a linha do tempo), que viram `null` com a API.
- `mock/`: a fonte fictícia. `mock/dados/` tem um arquivo por lava-car (`brilho.ts`, `espuma.ts`), cada um com a pessoa da equipe e os clientes (o primeiro é quem entra como cliente); para criar outro lava-car, adicione um arquivo e coloque-o em `LAVA_CARS`. O login escolhe o papel pelo e-mail (começa com `equipe` → equipe). As vagas contam os pedidos de todos os clientes. `simulacao-atendimento.ts` faz a linha do tempo andar.

## Dependências

- Depende de: `@pimenta/shared` (tipos e regras).
- Usado por: os hooks de todas as features.

## Decisões relevantes

- [ADR-0032](../../../../docs/adr/0032-camada-de-dados-do-app-com-fonte-ficticia.md): interface, fonte fictícia por lava-car e TanStack Query.
