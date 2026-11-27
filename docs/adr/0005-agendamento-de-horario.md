# 0005. Uso da assinatura por agendamento de horário

Status: Aceito

## Contexto

Com uma assinatura mensal, o lava-car precisa prever demanda, equipe e rotas de busca. É preciso decidir como o cliente aciona cada lavagem: agendando ou pedindo sob demanda.

## Decisão

O cliente **agenda data e hora** de cada lavagem e escolhe se quer busca/entrega ou se levará o carro.

Alternativas consideradas:

- **Sob demanda** ("quero lavar agora" e o lava-car aceita ou recusa): dinâmico, mas imprevisível para a operação — descartada.
- **Os dois modos**: mais complexo desde o início — adiada.

## Consequências

- O lava-car planeja capacidade e rotas; a lista do dia da equipe é determinística.
- O sistema precisa de agenda: horários, capacidade e regras (antecedência, cancelamento, remarcação) — ver P7.
- Menos flexibilidade para o cliente que decide em cima da hora; pode virar evolução.
- Agendamento é pré-requisito da linha do tempo; entra no MVP como item implícito.
