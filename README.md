# Projeto Pimenta

> Nome provisório (codinome). O nome definitivo da plataforma está em aberto — ver [decisões em aberto](docs/decisoes-em-aberto.md).

Plataforma **B2B white-label** de **agendamento de lava-car** com **busca e entrega do carro em domicílio** e **linha do tempo em tempo real** (estilo iFood) para o cliente acompanhar o carro.

## Mapa da documentação

| Documento | Para que serve |
|-----------|----------------|
| [docs/visao-geral.md](docs/visao-geral.md) | O que é o projeto, para quem, modelo de negócio, atores, fluxo e linha do tempo |
| [docs/funcionalidades.md](docs/funcionalidades.md) | Lista de funcionalidades por ator, com marcação de MVP / depois (para nada ser esquecido) |
| [docs/decisoes-em-aberto.md](docs/decisoes-em-aberto.md) | Perguntas ainda sem resposta, com opções e impacto |
| [docs/checklist-pre-producao.md](docs/checklist-pre-producao.md) | Tudo que precisa ser fechado antes de ir para produção (contrato, termos, LGPD, lojas...) |
| [docs/adr/README.md](docs/adr/README.md) | Índice dos ADRs (decisões já tomadas e o porquê) |

## Como rodar em desenvolvimento

Requisitos: Node 24 (rode `nvm use`, que lê o `.nvmrc`), pnpm 10 e Docker.

```bash
cp .env.example .env   # uma vez só: a API precisa do DATABASE_URL
pnpm install           # instala as dependências
pnpm db:up             # sobe o Postgres local (porta 5433)
pnpm dev:api           # sobe a API em http://localhost:3333
pnpm dev:mobile        # sobe o app (Expo) e mostra o QR code para o Expo Go
pnpm test              # roda todos os testes (precisa do banco no ar)
pnpm typecheck         # checa os tipos de todos os pacotes
pnpm db:psql           # abre o psql dentro do container
pnpm db:down           # desliga (os dados ficam guardados)
pnpm db:reset          # desliga e APAGA os dados
```

A porta é 5433 para não colidir com outros Postgres na máquina. Veja [ADR-0023](docs/adr/0023-ambiente-local-com-docker-compose.md).

| Pasta | O que é |
|-------|---------|
| [apps/mobile](apps/mobile/README.md) | App do cliente em Expo, com dados fictícios por enquanto. Como rodar no celular, conta do Expo e códigos do protótipo estão no README dele. |
| [apps/api](apps/api/README.md) | API em Fastify + Drizzle (hoje só o health check), publicada na Vercel |
| [packages/shared](packages/shared/README.md) | Contratos (schemas zod) e regras usados pelo app, pela web e pela API |

O painel web do lava-car vem depois.

## Como manter isto organizado

1. Surgiu uma ideia nova → vai em `docs/funcionalidades.md`.
2. Surgiu uma dúvida → vai em `docs/decisoes-em-aberto.md`.
3. A dúvida foi respondida → vira um ADR em `docs/adr/` e sai da lista de abertas.
4. ADR aceito **nunca é editado**; se a decisão mudar, cria-se um novo ADR que o substitui.
