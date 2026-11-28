# 0028. Taxa de busca e entrega fixa, definida por cada lava-car

Status: Aceito

## Contexto

A busca e entrega é cobrada à parte ([ADR-0011](0011-busca-e-entrega-cobrada-a-parte.md)), mas a forma de calcular a taxa estava em aberto (N6): fixa, por distância ou por zona. Cálculo por distância exige geocodificação do endereço e um serviço de mapas.

## Decisão

No MVP, cada lava-car define **um valor fixo** de taxa de busca e entrega. Ele vale para qualquer endereço atendido e é somado ao total do agendamento quando o cliente escolhe a busca.

Alternativas consideradas:

- **Por distância (km)**: mais justo, mas depende de mapas e geocodificação — adiada.
- **Por bairro ou zona**: exige cadastro de zonas pelo lava-car — adiada.

## Consequências

- Resolve a N6 para o MVP; nenhum serviço de mapas é necessário agora.
- Endereços distantes pagam o mesmo que os próximos; o lava-car compensa no valor fixo ou recusando a área.
- A área atendida (P6) continua em aberto; até lá, o lava-car pode cancelar pedidos fora da área.
- A taxa é copiada para o agendamento ao confirmar, como os preços dos serviços.
