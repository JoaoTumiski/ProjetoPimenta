# @pimenta/api

API da plataforma em **Fastify** ([ADR-0024](../../docs/adr/0024-api-com-fastify.md)) com **Drizzle** sobre PostgreSQL ([ADR-0025](../../docs/adr/0025-orm-drizzle.md)). Organizada por feature: cada pasta em `src/features/` tem rotas, controller, service, repositório, schema e tipos.

## Rodar localmente

Na raiz do monorepo, com Node 24 (`nvm use`):

```bash
pnpm db:up      # Postgres local na porta 5433
pnpm dev:api    # API em http://localhost:3333 com recarga automática
```

Teste rápido: `curl localhost:3333/health`.

## Estrutura

```
src/
├── criar-app.ts      # monta o Fastify e registra as features (sem abrir porta)
├── server.ts         # ponto de entrada (local e Vercel): chama listen()
├── config/
│   ├── env.ts        # lê e valida as variáveis de ambiente (zod)
│   └── database.ts   # pool do Postgres + Drizzle
└── features/
    └── health/       # GET /health
tests/                # espelha src/
```

## Features

| Feature | Rotas | Para quê |
|---------|-------|----------|
| `health` | `GET /health` | Diz se a API e o banco estão respondendo: 200 (`ok`) ou 503 (`degradado`). Não expõe a mensagem de erro interna. |

## Variáveis de ambiente

Lidas do `.env` da raiz em desenvolvimento (copie de `.env.example`). Em produção vêm do painel da Vercel.

| Variável | Padrão | Obrigatória |
|----------|--------|-------------|
| `DATABASE_URL` | — | sim |
| `PORT` | `3333` | não |
| `HOST` | `0.0.0.0` | não |
| `NODE_ENV` | `development` | não |

## Testes

```bash
pnpm --filter @pimenta/api test
```

Os testes de integração usam o Postgres local, então rode `pnpm db:up` antes.

## Deploy na Vercel

A Vercel tem suporte nativo a Fastify: detecta `src/server.ts` e roda o app inteiro como uma função, sem comando de build ([docs](https://vercel.com/docs/frameworks/backend/fastify)).

Configuração do projeto na Vercel:

| Campo | Valor |
|-------|-------|
| Root Directory | `apps/api` |
| Framework Preset | Fastify (detectado) |
| Build / Output | deixar vazio |
| Node.js | 24.x (vem do `engines` do `package.json`) |
| Variáveis | `DATABASE_URL` (a integração do Neon cria sozinha) |

A integração Neon da Vercel cria `DATABASE_URL` (com pooling, usada pela API) e `DATABASE_URL_UNPOOLED` (conexão direta, para migrações). Ao conectar o banco, deixe o **Custom Prefix vazio**; com prefixo, as variáveis ganham outro nome e a API não sobe.

A região das funções fica no [`vercel.json`](vercel.json) (`gru1`, São Paulo), a mesma do banco Neon. Assim não depende do painel e fica versionada.

**Ainda não validado em deploy real:** ESM com `"type": "module"` e pacotes do workspace que exportam `.ts` (hoje a API não importa nenhum). O primeiro deploy confirma.

## Decisões e cuidados

- **Só um ponto de entrada:** a Vercel aceita `src/app.*`, `src/index.*` ou `src/server.*` como entrada. Por isso a montagem se chama `criar-app.ts`, e o único arquivo com esses nomes é `server.ts`. Não crie `app.ts` ou `index.ts` em `src/`.
- **O `server.ts` importa `fastify` diretamente:** o build da Vercel só aceita como entrada um arquivo que importe `fastify` ele mesmo; importar por outro arquivo (como o `criar-app.ts`) não conta e o deploy falha com "No entrypoint found which imports fastify". Por isso o `server.ts` cria a instância com `Fastify(...)` e chama `configurarApp`.
- **TypeScript 6, não 7:** o build da Vercel faz typecheck usando a API JavaScript do TypeScript (`ts.sys`, `ts.readConfigFile`), que o TypeScript 7 (versão nativa) não oferece; com ele o deploy falha com `Cannot read properties of undefined (reading 'readFile')`. A versão fica no `package.json` da raiz. Só suba para a 7 quando a Vercel suportar.
- **`criar-app.ts` separado de `server.ts`:** o `configurarApp` registra as features e serve para o servidor e para os testes (via `criarApp`).
- **Erro em conexão ociosa do pool:** o pool do `pg` emite `error` quando o banco derruba uma conexão parada (reinício, suspensão do Neon). Esse evento é tratado em `config/database.ts`; sem isso, a API inteira cairia.
- **Sem build ainda:** roda com `tsx`. O formato de build para a Vercel será definido no teste de deploy do Fastify ([ADR-0024](../../docs/adr/0024-api-com-fastify.md)).
