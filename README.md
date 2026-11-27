# Projeto Pimenta

> Nome provisório (codinome). O nome definitivo da plataforma está em aberto — ver [decisões em aberto](docs/decisoes-em-aberto.md).

Plataforma **B2B white-label** de **assinatura mensal de lava-car** com **busca e entrega do carro em domicílio** e **linha do tempo em tempo real** (estilo iFood) para o cliente acompanhar o carro.

## Mapa da documentação

| Documento | Para que serve |
|-----------|----------------|
| [docs/visao-geral.md](docs/visao-geral.md) | O que é o projeto, para quem, modelo de negócio, atores, fluxo e linha do tempo |
| [docs/funcionalidades.md](docs/funcionalidades.md) | Lista de funcionalidades por ator, com marcação de MVP / depois (para nada ser esquecido) |
| [docs/decisoes-em-aberto.md](docs/decisoes-em-aberto.md) | Perguntas ainda sem resposta, com opções e impacto |
| [docs/checklist-pre-producao.md](docs/checklist-pre-producao.md) | Tudo que precisa ser fechado antes de ir para produção (contrato, termos, LGPD, lojas...) |
| [docs/adr/README.md](docs/adr/README.md) | Índice dos ADRs (decisões já tomadas e o porquê) |

## Como rodar em desenvolvimento

Requisitos: Node 20.19+, pnpm 10 e Docker.

```bash
cp .env.example .env   # opcional: os padrões já funcionam
pnpm db:up             # sobe o Postgres local (porta 5433)
pnpm db:psql           # abre o psql dentro do container
pnpm db:down           # desliga (os dados ficam guardados)
pnpm db:reset          # desliga e APAGA os dados
```

A porta é 5433 para não colidir com outros Postgres na máquina. As aplicações em `apps/` ainda não existem. Veja [ADR-0023](docs/adr/0023-ambiente-local-com-docker-compose.md).

## Como manter isto organizado

1. Surgiu uma ideia nova → vai em `docs/funcionalidades.md`.
2. Surgiu uma dúvida → vai em `docs/decisoes-em-aberto.md`.
3. A dúvida foi respondida → vira um ADR em `docs/adr/` e sai da lista de abertas.
4. ADR aceito **nunca é editado**; se a decisão mudar, cria-se um novo ADR que o substitui.
