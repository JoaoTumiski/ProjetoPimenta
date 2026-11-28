# Visão geral

## Ideia em uma frase

Vender para lava-cars da região uma plataforma, com a marca de cada um, para que os clientes **agendem serviços pelo app**, com **busca e entrega do carro em domicílio** e uma **barra de progresso estilo iFood** mostrando em que etapa o carro está.

## Problema e oportunidade

- Lava-cars pequenos combinam tudo por WhatsApp e telefone: horário, serviços, preço e busca. Dá trabalho e gera erro.
- O cliente não tem um lugar para ver os serviços, o preço e os horários livres.
- A busca/entrega em domicílio é um diferencial de conveniência, mas hoje é combinada por WhatsApp, sem visibilidade para o cliente.
- O cliente quer saber "cadê meu carro?" sem precisar ligar.

## Modelo de negócio (B2B)

- **Cliente pagante:** o lava-car (cidade/região do fundador).
- **Cliente final:** o dono do carro, que agenda os serviços do lava-car.
- O fundador **vende de forma customizada** para cada lava-car: o catálogo de serviços e os preços são definidos por ele.
- **Receita do fundador:** taxa de **setup** (implantação/customização) + **mensalidade fixa** do lava-car pela plataforma. Não há comissão sobre os serviços vendidos aos clientes finais. → [ADR-0001](adr/0001-modelo-de-receita-setup-mais-mensalidade.md)
- **Dinheiro dos clientes finais:** o lava-car recebe tudo diretamente; a plataforma não toca nesse dinheiro. → [ADR-0002](adr/0002-lava-car-recebe-pagamento-dos-clientes.md)

## Atores

| Ator | Descrição |
|------|-----------|
| **Cliente final** | Dono do carro. Escolhe serviços, agenda, acompanha a linha do tempo. Usa PWA ou app com a marca do lava-car. |
| **Equipe / motorista** | Funcionários do lava-car. Buscam e entregam carros, avançam etapas, fazem vistoria com fotos. |
| **Admin do lava-car** | Dono/gerente. Configura catálogo, preços, taxa de busca, agenda e equipe; vê agendamentos e operação. |
| **Super-admin (fundador)** | Cria e configura cada lava-car (tenant), acompanha mensalidades, suporte. |

## Plataformas

- **PWA** e **app nativo** (iOS/Android) desde o início, compartilhando código e back-end. → [ADR-0004](adr/0004-pwa-e-app-nativo-desde-o-inicio.md)
- O PWA reduz a barreira de entrada (sem baixar app); o app nativo entrega a experiência completa (ex.: Live Activities no iOS, na tela de bloqueio).
- **White-label:** cada lava-car tem sua marca (logo, cores, nome). → [ADR-0003](adr/0003-white-label-multi-tenant.md)
- No app nativo, um único app nas lojas com tema por lava-car; o PWA tem a marca de cada um. → [ADR-0014](adr/0014-app-nativo-unico-com-tema-por-tenant.md)
- Stack: TypeScript, com Next.js, Expo, API Node e PostgreSQL em monorepo. → [ADR-0008](adr/0008-stack-typescript.md), [ADR-0018](adr/0018-stack-next-expo-node-postgres.md)

## Fluxo principal

1. Lava-car é onboardado (fundador configura tenant, catálogo de serviços e preços).
2. Cliente final entra pelo link/app do lava-car, cadastra-se e cadastra o(s) carro(s), cada um com seu porte.
3. Cliente **escolhe os serviços** para um carro e vê o **valor total** pelo porte. → [ADR-0026](adr/0026-mvp-sem-assinatura-servicos-avulsos.md)
4. Cliente escolhe se quer **busca/entrega** (taxa fixa do lava-car) ou se vai levar, e **pede** dia e horário. O lava-car **confirma ou recusa** o pedido; sem resposta até 1h antes, ele expira. → [ADR-0005](adr/0005-agendamento-de-horario.md), [ADR-0028](adr/0028-taxa-de-busca-fixa-por-lava-car.md), [ADR-0031](adr/0031-agendamento-confirmado-pelo-lava-car.md)
5. O pagamento é feito na hora, direto ao lava-car, fora do app. → [ADR-0027](adr/0027-pagamento-na-hora-direto-ao-lava-car.md)
6. No dia, a equipe executa e avança as etapas; o cliente acompanha pela linha do tempo e recebe push.
7. Na retirada e na entrega há **vistoria com fotos**. → [ADR-0010](adr/0010-vistoria-com-fotos-e-termos.md)

## Linha do tempo (estilo iFood)

Lista fixa para todos os lava-cars. → [ADR-0017](adr/0017-linha-do-tempo-fixa-para-todos.md) Os textos exibidos podem ser ajustados.

**Com busca em domicílio**

1. A caminho
2. Chegamos (na origem)
3. Levando o carro
4. Na fila de espera
5. Lavando
6. Pronto
7. Entregando o carro
8. Entregue

**Cliente leva o carro** (sem busca): `Na fila de espera → Lavando → Pronto`.

**Como o status é atualizado:** manual pela equipe (um toque por etapa) com algumas etapas automáticas, como "chegamos" via GPS do motorista. → [ADR-0007](adr/0007-status-manual-com-automacao-parcial.md)

**Onde aparece:** barra na tela inicial do app/PWA e push a cada mudança. No iOS, mostrar na tela de bloqueio exige app nativo (Live Activities); no PWA a barra fica dentro do app + push (iOS exige PWA instalado na tela inicial).

## Decisões já tomadas

Ver o [índice de ADRs](adr/README.md).

## Fora de escopo (por enquanto)

- Motoristas autônomos/terceiros tipo Uber. → [ADR-0006](adr/0006-logistica-com-motoristas-do-lava-car.md)
- Automação total via câmeras/sensores.
- Marketplace com vários lava-cars no mesmo app.
- **Planos mensais (assinatura)**: ficam para depois que o básico estiver estável em produção. → [ADR-0026](adr/0026-mvp-sem-assinatura-servicos-avulsos.md)
- Pagamento dentro do app. → [ADR-0027](adr/0027-pagamento-na-hora-direto-ao-lava-car.md)
