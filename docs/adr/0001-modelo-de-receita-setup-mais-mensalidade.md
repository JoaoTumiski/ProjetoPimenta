# 0001. Modelo de receita: setup + mensalidade fixa

Status: Aceito

## Contexto

O produto é B2B e vendido de forma customizada para lava-cars da região. É preciso definir como o fundador ganha dinheiro. Há três variáveis: valor previsível, esforço de implantação (cada cliente tem catálogo e marca próprios) e complexidade operacional (split de pagamento, repasse, conciliação).

## Decisão

Cobrar de cada lava-car uma **taxa de setup** (implantação e customização) mais uma **mensalidade fixa** pelo uso da plataforma. Não haverá comissão sobre as assinaturas dos clientes finais.

Alternativas consideradas:

- **Percentual sobre cada assinatura**: cresce junto com o lava-car, mas exige intermediar ou auditar o dinheiro dos clientes finais — descartada.
- **Híbrido (fixo + %)**: mesma complexidade do percentual — descartada.
- **Somente mensalidade fixa**: não remunera o trabalho de implantação, que é grande no início — descartada.

## Consequências

- Receita previsível e fácil de cobrar; nenhuma dependência do volume de assinaturas do cliente.
- O fundador não precisa reconciliar valores de assinatura, o que simplifica a plataforma (ver [ADR-0002](0002-lava-car-recebe-pagamento-dos-clientes.md)).
- Se o lava-car vender muito, o fundador não ganha mais por isso; o preço da mensalidade precisa ser bem calibrado (ver decisão em aberto N2).
- Lava-car pequeno pode achar a mensalidade um risco antes de provar retorno; pode exigir piloto com condições especiais.
- É preciso um processo de cobrança e de suspensão para lava-car inadimplente (N3).
