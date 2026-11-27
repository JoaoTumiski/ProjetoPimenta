# 0023. Ambiente de desenvolvimento local com Docker Compose

Status: Proposto

## Contexto

Em produção o banco será o Neon e as aplicações rodarão na Vercel ([ADR-0022](0022-hospedagem-e-servicos-de-infraestrutura.md)). Desenvolver direto contra serviços na nuvem consome o limite gratuito, depende de internet e mistura dados de teste com dados reais. O desenvolvedor já tem Docker instalado.

## Decisão

Usar **Docker Compose apenas para as dependências** do desenvolvimento local:

- PostgreSQL, na mesma versão principal usada no Neon.
- Redis, somente quando o projeto passar a usá-lo.
- Um servidor de e-mail de teste (por exemplo, Mailpit), para ver e-mails de recuperação de senha sem enviar de verdade.

As aplicações (web, API e app Expo) **rodam diretamente na máquina**, com recarga automática, e não dentro de containers. A configuração fica em variáveis de ambiente por ambiente (local, preview, produção), com um arquivo de exemplo versionado e os segredos fora do repositório.

Alternativas consideradas:

- **Rodar as aplicações também em containers**: a Vercel não usa Docker, o app Expo depende de ferramentas nativas e a recarga fica mais lenta — descartada.
- **Desenvolver contra o Neon**: gasta cota gratuita e exige conexão — descartada, mas o Neon continua sendo usado em preview e produção.

## Consequências

- Desenvolvimento rápido, gratuito e offline, com banco descartável e fácil de recriar.
- Pequenas diferenças possíveis entre o Postgres local e o Neon; manter a mesma versão principal e testar migrações em um banco de preview antes de produção.
- É preciso manter migrações e dados de exemplo (seed) versionados, com ao menos um lava-car fictício para testes de multi-tenant.
- Quem for ajudar no projeto futuramente sobe tudo com um comando.
