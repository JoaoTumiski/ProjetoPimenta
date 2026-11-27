# 0024. API em Fastify

Status: Aceito

## Contexto

O [ADR-0018](0018-stack-next-expo-node-postgres.md) definiu uma API Node em TypeScript organizada por features, sem escolher o framework. A hospedagem prevista é a Vercel ([ADR-0022](0022-hospedagem-e-servicos-de-infraestrutura.md)), que executa funções serverless; frameworks tradicionais de servidor podem exigir adaptação para esse modelo. O desenvolvedor não conhece o Hono, que foi o primeiro candidato.

## Decisão

Usar **Fastify** como framework da API, com validação por schema e a organização por features (rotas, controller, service, repositório, schema).

Plano de contingência, nesta ordem:

1. Se o Fastify não rodar bem como função serverless na Vercel, tentar o adaptador oficial ou a execução da Vercel para Fastify.
2. Se ainda assim for inviável, usar **Hono**, que nasceu para ambientes serverless.

A escolha do ORM (Drizzle ou Prisma) continua em aberto e será registrada em um ADR próprio antes da primeira migração.

Alternativas consideradas:

- **Hono**: leve e pensado para serverless, mas desconhecido do desenvolvedor — fica como plano B.
- **Express**: o mais conhecido, porém mais antigo, sem validação nativa e menos tipado — descartado.

## Consequências

- Framework maduro, rápido e com bom ecossistema de plugins (validação, CORS, autenticação, rate limit).
- O comportamento do Fastify como função serverless na Vercel **ainda não foi validado**; isso deve ser testado cedo, com um deploy de teste no plano Hobby, antes de construir muito código em cima.
- Se for preciso trocar para Hono, o custo fica contido se rotas e regras de negócio forem mantidas separadas do framework (serviços e repositórios sem dependência de Fastify).
