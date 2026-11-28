# 0026. MVP sem assinatura: o cliente agenda serviços avulsos do catálogo do lava-car

Status: Aceito

## Contexto

O MVP foi desenhado em torno de planos mensais ([ADR-0009](0009-planos-definidos-livremente-pelo-lava-car.md), [ADR-0013](0013-varios-carros-e-plano-por-carro.md), [ADR-0016](0016-regras-de-plano-suportadas-no-mvp.md)). Ao montar o protótipo do app, ficou claro que a assinatura é a parte mais complexa do produto: saldo por ciclo, expiração, limite de frequência, controle de pagamento, inadimplência, troca e cancelamento de plano. Tudo isso antes de o básico (agendar, buscar, acompanhar) estar validado com clientes reais.

O projeto é do fundador, sem prazo, e a prioridade passou a ser colocar em produção um fluxo simples que funcione bem.

## Decisão

No MVP **não há planos nem assinatura**. O cliente:

1. cadastra seus carros (vários por cliente, cada um com porte);
2. escolhe, entre os **serviços do catálogo do lava-car**, os que quer naquela visita;
3. vê o **valor total**, calculado pelo preço de cada serviço para o porte do carro;
4. escolhe se **leva o carro** ou pede **busca e entrega** (com taxa, [ADR-0011](0011-busca-e-entrega-cobrada-a-parte.md));
5. escolhe dia e horário e confirma o agendamento.

Cada lava-car continua definindo livremente seu catálogo: nome, descrição e preço por porte de cada serviço. A plataforma continua multi-tenant e white-label ([ADR-0003](0003-white-label-multi-tenant.md), [ADR-0014](0014-app-nativo-unico-com-tema-por-tenant.md)); só o modelo comercial dentro do app ficou mais simples.

Os ADRs de agenda ([ADR-0005](0005-agendamento-de-horario.md), [ADR-0020](0020-regras-de-agenda-configuraveis-por-lava-car.md)) e de busca ([ADR-0011](0011-busca-e-entrega-cobrada-a-parte.md)) continuam valendo; onde falam em "assinatura", leia-se "agendamento de serviços".

Alternativas consideradas:

- **Manter a assinatura no MVP**: é o diferencial original, mas atrasa o lançamento e concentra o risco técnico num fluxo ainda não validado — adiada.
- **Avulso e assinatura juntos**: dobra as regras e as telas — descartada para o MVP.

## Consequências

- Substitui os ADRs 0009, 0013 e 0016. A assinatura volta como evolução, com ADR próprio, quando o básico estiver estável em produção.
- Modelo de dados mais simples: serviço (preço por porte) e agendamento com a lista de serviços, os preços no momento do pedido e o total. Não há saldo, ciclo nem contagem de uso.
- O argumento de venda para o lava-car muda de "receita recorrente" para "agendamento, busca e entrega e acompanhamento com a sua marca".
- O preço de cada serviço é copiado para o agendamento ao confirmar, para que mudanças no catálogo não alterem pedidos já feitos.
- Sem fidelização por plano, a recorrência do cliente depende da experiência e, no futuro, de lembretes e da própria assinatura.
