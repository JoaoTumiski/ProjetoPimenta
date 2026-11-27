# Funcionalidades

Legenda: **MVP** = primeira versão vendável para o primeiro lava-car · **Depois** = após o MVP · **?** = ainda não decidido (ver [decisões em aberto](decisoes-em-aberto.md)).

> O MVP foi definido como: **catálogo e planos**, **linha do tempo + push** e **app da equipe + vistoria**. Itens marcados "MVP (implícito)" não foram citados, mas são pré-requisito dos três e precisam de confirmação.

## Cliente final (PWA / app)

| Funcionalidade | Fase |
|----------------|------|
| Cadastro / login | MVP (implícito) |
| Cadastro de vários carros: placa, modelo, porte (assinatura por carro) | MVP (implícito) |
| Entrar no lava-car certo dentro do app único (link/QR ou código curto) — [ADR-0021](adr/0021-entrada-no-lava-car-por-link-qr-e-codigo.md) | MVP (implícito) |
| Recuperação de senha por e-mail — [ADR-0019](adr/0019-login-com-email-e-senha.md) | MVP (implícito) |
| Ver catálogo de serviços e planos do lava-car | MVP |
| Contratar / ver status da própria assinatura (pagamento fora do app, status marcado pelo lava-car) | MVP |
| Agendar lavagem (data/hora, com ou sem busca) | MVP (implícito) |
| Barra de linha do tempo na home | MVP |
| Push a cada mudança de etapa | MVP |
| Ver fotos da vistoria (retirada e entrega) | MVP |
| Ver saldo de lavagens / uso do plano | MVP (implícito) |
| Histórico de lavagens | Depois |
| Pagamento da assinatura dentro do app (Pix/cartão recorrente) | Depois |
| Pagamento da taxa de busca/entrega dentro do app | ? |
| Avaliar o atendimento | Depois |
| Live Activity na tela de bloqueio (iOS, só app nativo) | Depois (app nativo) |
| Cupons / indicação de amigo | Depois |
| Cancelar, pausar ou trocar de plano (no MVP, o admin resolve manualmente) | Depois |

## Equipe / motorista (app)

| Funcionalidade | Fase |
|----------------|------|
| Login da equipe | MVP |
| Lista do dia: agendamentos e endereços | MVP |
| Avançar etapa com um toque | MVP |
| Vistoria com fotos na retirada e na entrega | MVP |
| Validar uso da assinatura (QR code / check-in) | ? |
| Compartilhar localização para "chegamos" automático (GPS) | MVP (parcial, ver ADR-0007) |
| Rota até o endereço do cliente | Depois |
| Observações do carro/cliente (ex.: "tem cachorro", "arranhão antigo") | Depois |

## Admin do lava-car (painel web)

| Funcionalidade | Fase |
|----------------|------|
| Cadastro de serviços e preços | MVP |
| Montar planos livremente: pacote de N lavagens, ilimitado com limite de frequência, preço por porte; sobras expiram ([ADR-0016](adr/0016-regras-de-plano-suportadas-no-mvp.md)) | MVP |
| Configurar taxa e regra de busca/entrega | MVP |
| Configurar agenda: horários, capacidade, antecedência mínima, prazo de cancelamento/remarcação — [ADR-0020](adr/0020-regras-de-agenda-configuraveis-por-lava-car.md) | MVP (implícito) |
| Gerar link, QR code e código curto do lava-car para divulgação | MVP (implícito) |
| Gerenciar equipe | MVP (implícito) |
| Ver assinantes e uso | MVP (implícito) |
| Identidade visual (logo, cores, nome) | MVP |
| Marcar assinatura como paga/pendente/inadimplente (manual) | MVP |
| Relatórios (faturamento, retenção, lavagens por plano) | Depois |
| Cobrança recorrente automática com gateway próprio | Depois |

## Super-admin (fundador)

| Funcionalidade | Fase |
|----------------|------|
| Criar e configurar um lava-car (tenant) | MVP |
| Controle de mensalidade e setup de cada lava-car | ? |
| Suspender tenant inadimplente | ? |
| Visão global de uso (assinantes, agendamentos por tenant) | Depois |

## Transversais

- Termos de uso e responsabilidade padrão (cliente ↔ lava-car) — [ADR-0010](adr/0010-vistoria-com-fotos-e-termos.md)
- LGPD: fotos, localização, placa, dados pessoais
- Notificações push (web push + nativo)
- Multi-tenant e white-label — [ADR-0003](adr/0003-white-label-multi-tenant.md)

## Ideias soltas (backlog sem prioridade)

_Anote aqui tudo que surgir, sem filtrar._

-
