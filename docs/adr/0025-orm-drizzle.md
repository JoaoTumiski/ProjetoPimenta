# 0025. Drizzle como ORM e ferramenta de migrações

Status: Aceito

## Contexto

A API em Fastify ([ADR-0024](0024-api-com-fastify.md)) precisa acessar o PostgreSQL, que é local em desenvolvimento ([ADR-0023](0023-ambiente-local-com-docker-compose.md)) e Neon em produção ([ADR-0022](0022-hospedagem-e-servicos-de-infraestrutura.md)). A API deve rodar como função serverless, e o isolamento entre lava-cars usa row-level security com o tenant definido por transação (`SET LOCAL`, [ADR-0015](0015-isolamento-de-tenant-por-coluna.md)).

## Decisão

Usar **Drizzle ORM** para o acesso a dados e **drizzle-kit** para gerar e aplicar migrações. O schema do banco é escrito em TypeScript. A conexão usa o driver `pg` (node-postgres), o mesmo em desenvolvimento e produção.

Alternativas consideradas:

- **Prisma**: muito conhecido e com ótima experiência de uso, mas mais pesado em serverless, e executar `SET LOCAL` por transação para a RLS exige mais trabalho — descartada.
- **SQL puro com `pg`**: controle total, mas muito código repetitivo e sem tipos gerados — descartada.

## Consequências

- Tipos do banco gerados a partir do schema em TypeScript, compartilháveis com o resto do monorepo.
- O SQL gerado é previsível e fácil de inspecionar; transações com `SET LOCAL` são diretas.
- Migrações versionadas em arquivos SQL no repositório, revisáveis antes de aplicar no Neon.
- Drizzle tem menos material e comunidade que o Prisma; dúvidas podem exigir ler a documentação oficial.
- Se, no teste na Vercel, for necessário trocar o driver `pg` pelo driver serverless do Neon, o Drizzle suporta os dois sem mudar o schema.
