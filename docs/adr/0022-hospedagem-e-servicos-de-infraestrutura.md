# 0022. Hospedagem e serviços de infraestrutura (Vercel, Neon, R2, Resend, Expo Push)

Status: Proposto

## Contexto

O projeto é desenvolvido por uma pessoa e o custo fixo deve ser o menor possível no início. A stack já está definida ([ADR-0018](0018-stack-next-expo-node-postgres.md)); faltava escolher onde hospedar e quais serviços usar para banco, fotos, e-mail e notificações. A pesquisa feita em 2026-11 mostrou os pontos abaixo (preços e limites mudam; confirmar nas páginas oficiais antes de contratar):

- A Vercel Hobby é restrita a uso pessoal e não comercial; uso comercial exige o plano Pro (cerca de US$ 20 por mês por usuário).
- O plano gratuito do Neon tem 1 GB por projeto e 100 CU-horas de computação por mês, e o banco "dorme" após 5 minutos sem uso.
- O Upstash Redis gratuito tem 500 mil comandos por mês e 256 MB.
- O Cloudflare R2 gratuito tem 10 GB de armazenamento e saída de dados sem cobrança.
- O Resend gratuito permite cerca de 100 e-mails por dia.

## Decisão

Adotar, para o início:

- **Aplicações (web e API):** Vercel. Plano Hobby enquanto for desenvolvimento e teste; **plano Pro assim que houver uso comercial** (lava-car piloto pagando setup).
- **Banco:** Neon (PostgreSQL), plano gratuito no início.
- **Fotos da vistoria:** Cloudflare R2.
- **E-mail transacional** (recuperação de senha): Resend.
- **Notificações:** Expo Push (app) e Web Push (PWA).
- **Redis (Upstash):** opcional e adiado. Só entra quando houver necessidade real, como limitar tentativas de login.
- **Tempo real da linha do tempo:** consulta periódica (polling) enquanto a tela está aberta, somada ao push. Resolve a decisão T5 sem conexão persistente.

Alternativas consideradas:

- **Manter tudo na Vercel Hobby**: viola a política de uso não comercial a partir do piloto pago — descartada.
- **Provedor com container sempre ligado (Render, Fly, Railway)**: permite WebSocket, mas tem plano gratuito limitado ou custo fixo maior — não necessária agora.
- **Supabase** (banco, auth, storage e realtime juntos): já descartado no ADR-0018 por acoplamento.

## Consequências

- Custo no desenvolvimento praticamente zero e, no piloto, em torno de US$ 20 por mês (Vercel Pro), fora contas de loja e domínio.
- O banco gratuito do Neon dorme; a primeira requisição depois de um tempo parado fica mais lenta. Aceitável no piloto.
- Funções serverless não mantêm conexões longas, então não haverá WebSocket nesta fase. Se a experiência da linha do tempo exigir tempo real de verdade, será necessário um novo ADR.
- Com conexões em pool no Neon, a configuração do tenant para a segurança por linha ([ADR-0015](0015-isolamento-de-tenant-por-coluna.md)) precisa ser feita dentro da transação (`SET LOCAL`).
- Os termos comerciais de Neon, Upstash e Cloudflare não foram verificados e precisam ser lidos antes do primeiro cliente real.
- Este ADR passa a **Aceito** quando o primeiro deploy de produção for feito. Mapas e GPS continuam em aberto (T4).
