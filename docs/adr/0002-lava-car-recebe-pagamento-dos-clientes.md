# 0002. O lava-car recebe diretamente o pagamento dos clientes finais

Status: Aceito

## Contexto

Os clientes finais pagam assinaturas mensais ao lava-car. É preciso decidir por onde esse dinheiro passa: pela plataforma (com repasse ou split) ou direto para o lava-car. Como a receita do fundador é setup + mensalidade fixa ([ADR-0001](0001-modelo-de-receita-setup-mais-mensalidade.md)), ele não precisa de nenhuma fatia desse dinheiro.

## Decisão

O **lava-car recebe diretamente** o que o cliente final paga. A plataforma não custodia, não divide e não repassa esses valores. O lava-car paga ao fundador apenas a mensalidade fixa.

Alternativas consideradas:

- **Split automático em gateway** (Asaas, Mercado Pago, Stripe Connect, Pagar.me): exige subconta e KYC por lava-car e só faz sentido com comissão — descartada.
- **Plataforma recebe tudo e repassa**: o fundador viraria intermediário financeiro (impostos, risco, conciliação) — descartada.

## Consequências

- Menos risco regulatório, fiscal e financeiro para o fundador; produto mais simples.
- Cobrança recorrente automática dentro do app deixa de ser obrigatória no MVP; passa a ser evolução (cada lava-car com o seu gateway).
- **Pendência:** no MVP o app precisa saber se a assinatura está ativa. Como isso é registrado (manual, link do lava-car) está em aberto (N1).
- O fundador não tem visibilidade financeira independente do faturamento do lava-car; só da quantidade de assinaturas e uso registrados na plataforma.
