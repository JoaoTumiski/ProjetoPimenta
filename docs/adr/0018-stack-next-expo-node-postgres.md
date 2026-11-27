# 0018. Stack: Next.js, Expo, API Node e PostgreSQL em monorepo

Status: Aceito

## Contexto

O [ADR-0008](0008-stack-typescript.md) fixou TypeScript e deixou os frameworks em aberto. É preciso confirmar as tecnologias concretas para começar, com um único desenvolvedor e quatro superfícies: PWA do cliente, painel admin, app nativo e API.

## Decisão

- **Web (PWA do cliente e painel admin):** Next.js.
- **App nativo (cliente e equipe):** Expo / React Native.
- **API:** Node.js em TypeScript, organizada por features.
- **Banco:** PostgreSQL com row-level security ([ADR-0015](0015-isolamento-de-tenant-por-coluna.md)).
- **Repositório:** monorepo com pacotes compartilhados (tipos, validações, regras de plano).

Hospedagem, push, armazenamento de fotos, mapas e tempo real continuam em aberto e viram ADRs próprios.

Alternativas consideradas:

- **Supabase no lugar da API própria**: menos código no início, porém mais acoplamento a um serviço — descartada.

## Consequências

- Linguagem única e pacotes compartilhados entre web, app e API.
- A API própria dá controle sobre as regras de plano e a linha do tempo, ao custo de mais código para escrever e operar.
- Live Activities no iOS exigirá módulo nativo dentro do Expo; avaliar quando for implementar.
- Auth, push, armazenamento de fotos e hospedagem precisam ser escolhidos antes do primeiro deploy.
