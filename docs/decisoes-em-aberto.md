# Decisões em aberto

Perguntas que ainda precisam de resposta. Quando uma for decidida, vira ADR e sai desta lista.

Prioridade: 🔴 bloqueia o MVP · 🟡 precisa antes do primeiro lava-car pagar · 🟢 pode esperar.

## Negócio

| # | Pergunta | Opções / observações | Prio |
|---|----------|----------------------|------|
| N2 | **Quanto cobrar de setup e de mensalidade?** | Mensalidade única ou faixas (por tamanho do lava-car, nº de clientes ou agendamentos, nº de funcionários)? Setup cobre o quê? | 🟡 |
| N3 | **Como cobrar e como lidar com o lava-car inadimplente?** | Boleto/Pix mensal; contrato B2B; suspender o tenant após X dias? Contrato de fidelidade? | 🟡 |
| N4 | **Nome e marca da plataforma.** "Pimenta" é codinome. | Aparece na loja de apps ([ADR-0014](adr/0014-app-nativo-unico-com-tema-por-tenant.md)) e talvez como "feito por" nos PWAs. | 🟡 |
| N5 | **Condições do piloto.** O lava-car piloto já está definido: é o do tio do fundador, que aceitou. | Falta combinar desconto de setup, meses sem mensalidade, preço de fundador, feedback e depoimento em troca. | 🟡 |
| N8 | **Multi-unidade:** um lava-car pode ter filiais? | Impacta o modelo de dados. | 🟡 |

## Produto

| # | Pergunta | Opções / observações | Prio |
|---|----------|----------------------|------|
| P2 | **Quais etapas são automáticas?** | "Chegamos" por GPS/geofence? "Na fila" no check-in? Todas as demais manuais? ([ADR-0007](adr/0007-status-manual-com-automacao-parcial.md)) | 🟡 |
| P6 | **Área de cobertura da busca.** | Raio, bairros atendidos, horários permitidos. | 🟡 |
| P8 | **O que acontece quando o carro tem problema** (dano, item esquecido, cliente ausente na entrega, atraso)? | Fluxos de exceção e como aparecem na linha do tempo. | 🟢 |
| P9 | **Comunicação por WhatsApp** além de push? | Muitos clientes preferem. Custo da API oficial. | 🟢 |

## Técnica

| # | Pergunta | Opções / observações | Prio |
|---|----------|----------------------|------|
| T2 | **Domínio do PWA:** subdomínio da plataforma (`lavacar.suaplataforma.com`) ou domínio próprio do lava-car? | Subdomínio é simples; domínio próprio exige DNS/SSL por cliente. | 🟡 |
| T4 | **Serviços ainda sem escolha:** mapas para a equipe, como rota até o cliente e o "chegamos" por GPS (o endereço de busca já usa o GPS do celular, [ADR-0030](adr/0030-endereco-de-busca-pela-localizacao-do-celular.md); API: Fastify, [ADR-0024](adr/0024-api-com-fastify.md); ORM: Drizzle, [ADR-0025](adr/0025-orm-drizzle.md)). | Hospedagem, banco, fotos, e-mail e push foram propostos no [ADR-0022](adr/0022-hospedagem-e-servicos-de-infraestrutura.md) (aguardando virar Aceito no primeiro deploy). Cada escolha restante vira ADR. | 🟡 |
| T5 | **Tempo real da linha do tempo:** WebSocket, SSE ou polling + push? | Proposto: polling + push, no [ADR-0022](adr/0022-hospedagem-e-servicos-de-infraestrutura.md). Reavaliar se a experiência exigir tempo real de verdade. | 🟢 |
| T7 | **Contas de loja:** criar Apple Developer (US$ 99/ano) e Google Play. | Conta única do fundador, conforme o ADR-0014; falta só abrir e verificar CNPJ/identidade. | 🟡 |

## Legal e riscos

> Decidido tratar tudo desta seção no final, antes da produção, com app e site fechados, para que os textos reflitam o produto final. A lista de conferência está em [checklist-pre-producao.md](checklist-pre-producao.md).

| # | Pergunta | Opções / observações | Prio |
|---|----------|----------------------|------|
| L1 | **Termos de uso e contrato de responsabilidade** (cliente ↔ lava-car) e contrato B2B (você ↔ lava-car). | Precisa de revisão de advogado. Decidiu-se por vistoria + termos ([ADR-0010](adr/0010-vistoria-com-fotos-e-termos.md)), mas o texto não existe. | 🟡 |
| L2 | **LGPD:** fotos do carro, placa, endereço, localização do motorista. | Base legal, retenção das fotos, política de privacidade. Quem é controlador (lava-car) e quem é operador (você)? | 🟡 |
| L3 | **Seguro:** o lava-car tem cobertura para o carro do cliente durante busca/entrega? | Responsabilidade do lava-car; vale exigir ciência no onboarding. | 🟡 |
| L4 | **Impostos e CNPJ:** como você emite nota do setup e da mensalidade? | Conversar com contador. | 🟡 |

## Para confirmar

- O MVP não marcou **agendamento**, **cadastro de cliente/carro** nem **painel admin**, mas são pré-requisito dos três itens escolhidos. Estão marcados como "MVP (implícito)" em [funcionalidades](funcionalidades.md).
- O **GPS do motorista** (para "chegamos" automático) é dado pessoal do funcionário. Ver L2.

## Já resolvidas

| # | Decisão | ADR |
|---|---------|-----|
| — | MVP sem assinatura: serviços avulsos com preço por porte (substitui N1, N7, N9, N10 e P3, que eram sobre planos) | [0026](adr/0026-mvp-sem-assinatura-servicos-avulsos.md) |
| — | Pagamento na hora, direto ao lava-car | [0027](adr/0027-pagamento-na-hora-direto-ao-lava-car.md) |
| N6 | Taxa de busca fixa, definida por lava-car | [0028](adr/0028-taxa-de-busca-fixa-por-lava-car.md) |
| — | O lava-car confirma ou recusa cada pedido; pendente segura a vaga e expira 1h antes (substitui o 0029) | [0031](adr/0031-agendamento-confirmado-pelo-lava-car.md) |
| P1 | Etapas da linha do tempo fixas para todos | [0017](adr/0017-linha-do-tempo-fixa-para-todos.md) |
| P4 | Vários carros por cliente, cada um com porte | [0026](adr/0026-mvp-sem-assinatura-servicos-avulsos.md) |
| P5 | Login do cliente com e-mail e senha | [0019](adr/0019-login-com-email-e-senha.md) |
| P7 | Regras de agenda configuráveis por lava-car | [0020](adr/0020-regras-de-agenda-configuraveis-por-lava-car.md) |
| P10 | Entrada no lava-car por link/QR e código | [0021](adr/0021-entrada-no-lava-car-por-link-qr-e-codigo.md) |
| T1 | App nativo único com tema por tenant | [0014](adr/0014-app-nativo-unico-com-tema-por-tenant.md) |
| T3 | Isolamento por `tenant_id` + RLS | [0015](adr/0015-isolamento-de-tenant-por-coluna.md) |
| T4 (parcial) | Next.js, Expo, API Node, Postgres, monorepo | [0018](adr/0018-stack-next-expo-node-postgres.md) |
| T4 (parcial) | Endereço de busca pela localização do celular, sem serviço de mapas pago | [0030](adr/0030-endereco-de-busca-pela-localizacao-do-celular.md) |
| T6 | Monorepo | [0018](adr/0018-stack-next-expo-node-postgres.md) |
