# Architecture Decision Records

Registro histórico das decisões arquiteturais e de produto deste projeto. ADR aceito não é editado: se a decisão mudar, cria-se um novo ADR que o substitui.

| Número | Título | Status |
|--------|--------|--------|
| [0001](0001-modelo-de-receita-setup-mais-mensalidade.md) | Modelo de receita: setup + mensalidade fixa | Aceito |
| [0002](0002-lava-car-recebe-pagamento-dos-clientes.md) | O lava-car recebe diretamente o pagamento dos clientes finais | Aceito |
| [0003](0003-white-label-multi-tenant.md) | White-label por lava-car em arquitetura multi-tenant | Aceito |
| [0004](0004-pwa-e-app-nativo-desde-o-inicio.md) | PWA e app nativo desde o início | Aceito |
| [0005](0005-agendamento-de-horario.md) | Uso da assinatura por agendamento de horário | Aceito |
| [0006](0006-logistica-com-motoristas-do-lava-car.md) | Busca e entrega feitas por motoristas do próprio lava-car | Aceito |
| [0007](0007-status-manual-com-automacao-parcial.md) | Atualização de status manual com automação parcial | Aceito |
| [0008](0008-stack-typescript.md) | TypeScript como linguagem única do projeto | Aceito |
| [0009](0009-planos-definidos-livremente-pelo-lava-car.md) | Planos e catálogo definidos livremente por cada lava-car | Substituído por 0026 |
| [0010](0010-vistoria-com-fotos-e-termos.md) | Vistoria com fotos no app e termos de responsabilidade | Aceito |
| [0011](0011-busca-e-entrega-cobrada-a-parte.md) | Busca e entrega cobradas à parte da assinatura | Aceito |
| [0012](0012-status-de-pagamento-manual-no-mvp.md) | Status de pagamento da assinatura marcado manualmente pelo lava-car no MVP | Substituído por 0027 |
| [0013](0013-varios-carros-e-plano-por-carro.md) | Um cliente pode ter vários carros, e a assinatura é por carro | Substituído por 0026 |
| [0014](0014-app-nativo-unico-com-tema-por-tenant.md) | App nativo único nas lojas com tema por tenant | Aceito |
| [0015](0015-isolamento-de-tenant-por-coluna.md) | Isolamento multi-tenant por coluna tenant_id | Aceito |
| [0016](0016-regras-de-plano-suportadas-no-mvp.md) | Regras de plano suportadas no MVP | Substituído por 0026 |
| [0017](0017-linha-do-tempo-fixa-para-todos.md) | Linha do tempo com etapas fixas para todos os lava-cars | Aceito |
| [0018](0018-stack-next-expo-node-postgres.md) | Stack: Next.js, Expo, API Node e PostgreSQL em monorepo | Aceito |
| [0019](0019-login-com-email-e-senha.md) | Login do cliente final com e-mail e senha | Aceito |
| [0020](0020-regras-de-agenda-configuraveis-por-lava-car.md) | Regras de agenda configuráveis por lava-car | Aceito |
| [0021](0021-entrada-no-lava-car-por-link-qr-e-codigo.md) | Entrada do cliente no lava-car por link/QR e código | Aceito |
| [0022](0022-hospedagem-e-servicos-de-infraestrutura.md) | Hospedagem e serviços de infraestrutura (Vercel, Neon, R2, Resend, Expo Push) | Proposto |
| [0023](0023-ambiente-local-com-docker-compose.md) | Ambiente de desenvolvimento local com Docker Compose | Proposto |
| [0024](0024-api-com-fastify.md) | API em Fastify | Aceito |
| [0025](0025-orm-drizzle.md) | Drizzle como ORM e ferramenta de migrações | Aceito |
| [0026](0026-mvp-sem-assinatura-servicos-avulsos.md) | MVP sem assinatura: o cliente agenda serviços avulsos do catálogo do lava-car | Aceito |
| [0027](0027-pagamento-na-hora-direto-ao-lava-car.md) | Pagamento do serviço na hora, direto ao lava-car | Aceito |
| [0028](0028-taxa-de-busca-fixa-por-lava-car.md) | Taxa de busca e entrega fixa, definida por cada lava-car | Aceito |
| [0029](0029-agendamento-confirmado-na-hora.md) | Agendamento confirmado na hora quando há vaga | Substituído por 0031 |
| [0030](0030-endereco-de-busca-pela-localizacao-do-celular.md) | Endereço de busca pela localização do celular, sem serviço de mapas pago | Aceito |
| [0031](0031-agendamento-confirmado-pelo-lava-car.md) | O lava-car confirma ou recusa cada pedido de agendamento | Aceito |
| [0032](0032-camada-de-dados-do-app-com-fonte-ficticia.md) | Camada de dados do app atrás de uma interface, com fonte fictícia até a API existir | Aceito |
| [0033](0033-navegacao-e-estilo-do-app.md) | Navegação com Expo Router e estilo próprio com tema por lava-car | Aceito |
| [0034](0034-commits-feitos-so-pelo-fundador.md) | Commits e pushes feitos só pelo fundador; o assistente de IA só sugere o comando | Aceito |

## Ainda sem ADR

As decisões pendentes estão em [../decisoes-em-aberto.md](../decisoes-em-aberto.md).
