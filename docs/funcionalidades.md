# Funcionalidades

Legenda: **MVP** = primeira versão vendável para o primeiro lava-car · **Depois** = após o MVP · **?** = ainda não decidido (ver [decisões em aberto](decisoes-em-aberto.md)).

> O MVP foi definido como: **catálogo de serviços e agendamento**, **linha do tempo + push** e **app da equipe + vistoria**. Planos e assinatura saíram do MVP ([ADR-0026](adr/0026-mvp-sem-assinatura-servicos-avulsos.md)). Itens marcados "MVP (implícito)" não foram citados, mas são pré-requisito dos três e precisam de confirmação.

## Cliente final (PWA / app)

| Funcionalidade | Fase |
|----------------|------|
| Cadastro / login | MVP (implícito) |
| Cadastro de vários carros: placa, modelo, porte (o porte define o preço) | MVP |
| Entrar no lava-car certo dentro do app único (link/QR ou código curto) — [ADR-0021](adr/0021-entrada-no-lava-car-por-link-qr-e-codigo.md) | MVP (implícito) |
| Recuperação de senha por e-mail — [ADR-0019](adr/0019-login-com-email-e-senha.md) | MVP (implícito) |
| Escolher os serviços do catálogo e ver o valor total pelo porte do carro — [ADR-0026](adr/0026-mvp-sem-assinatura-servicos-avulsos.md) | MVP |
| Pedir agendamento (serviços, levar ou busca com taxa fixa, data/hora) e acompanhar a resposta do lava-car — [ADR-0031](adr/0031-agendamento-confirmado-pelo-lava-car.md) | MVP |
| Push quando o lava-car confirmar ou recusar o pedido | MVP |
| Preencher o endereço de busca com "Usar minha localização" (GPS do celular) — [ADR-0030](adr/0030-endereco-de-busca-pela-localizacao-do-celular.md) | MVP |
| Autocompletar endereço enquanto digita (ex.: Google Places) | Depois |
| Ver próximos agendamentos e cancelar dentro do prazo | MVP |
| Barra de linha do tempo na home | MVP |
| Push a cada mudança de etapa | MVP |
| Ver fotos da vistoria (retirada e entrega) | MVP |
| Histórico de lavagens | Depois |
| Pagamento dentro do app (no MVP, paga na hora ao lava-car — [ADR-0027](adr/0027-pagamento-na-hora-direto-ao-lava-car.md)) | Depois |
| Planos mensais / assinatura | Depois |
| Avaliar o atendimento | Depois |
| Live Activity na tela de bloqueio (iOS, só app nativo) | Depois (app nativo) |
| Cupons / indicação de amigo | Depois |

## Equipe / motorista (app)

| Funcionalidade | Fase |
|----------------|------|
| Login da equipe | MVP |
| Lista do dia: agendamentos e endereços | MVP |
| Avançar etapa com um toque | MVP |
| Vistoria com fotos na retirada e na entrega | MVP |
| Compartilhar localização para "chegamos" automático (GPS) | MVP (parcial, ver ADR-0007) |
| Rota até o endereço do cliente | Depois |
| Observações do carro/cliente (ex.: "tem cachorro", "arranhão antigo") | Depois |

## Admin do lava-car (painel web)

| Funcionalidade | Fase |
|----------------|------|
| Cadastro de serviços com preço por porte | MVP |
| Configurar a taxa fixa de busca/entrega — [ADR-0028](adr/0028-taxa-de-busca-fixa-por-lava-car.md) | MVP |
| Configurar agenda: horários, capacidade, antecedência mínima, prazo de cancelamento/remarcação — [ADR-0020](adr/0020-regras-de-agenda-configuraveis-por-lava-car.md) | MVP (implícito) |
| Gerar link, QR code e código curto do lava-car para divulgação | MVP (implícito) |
| Gerenciar equipe | MVP (implícito) |
| Pedidos para confirmar: confirmar ou recusar com motivo — [ADR-0031](adr/0031-agendamento-confirmado-pelo-lava-car.md) | MVP |
| Ver agendamentos do dia e da semana; cancelar um agendamento | MVP |
| Identidade visual (logo, cores, nome) | MVP |
| Relatórios (faturamento, serviços mais vendidos, clientes que voltam) | Depois |

## Super-admin (fundador)

| Funcionalidade | Fase |
|----------------|------|
| Criar e configurar um lava-car (tenant) | MVP |
| Controle de mensalidade e setup de cada lava-car | ? |
| Suspender tenant inadimplente | ? |
| Visão global de uso (clientes, agendamentos por tenant) | Depois |

## Transversais

- Termos de uso e responsabilidade padrão (cliente ↔ lava-car) — [ADR-0010](adr/0010-vistoria-com-fotos-e-termos.md)
- LGPD: fotos, localização, placa, dados pessoais
- Notificações push (web push + nativo)
- Multi-tenant e white-label — [ADR-0003](adr/0003-white-label-multi-tenant.md)

## Ideias soltas (backlog sem prioridade)

_Anote aqui tudo que surgir, sem filtrar._

-
