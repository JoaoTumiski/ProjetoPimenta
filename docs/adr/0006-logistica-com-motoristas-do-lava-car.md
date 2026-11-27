# 0006. Busca e entrega feitas por motoristas do próprio lava-car

Status: Aceito

## Contexto

A busca em domicílio é um diferencial do produto. É preciso decidir quem executa: a equipe do lava-car ou motoristas externos conectados pela plataforma (modelo Uber).

## Decisão

A busca e a entrega são feitas por **motoristas e funcionários do próprio lava-car**. A plataforma fornece a eles um app/tela de operação.

Alternativas consideradas:

- **Motoristas autônomos da plataforma**: exigem cadastro, seguro, pagamento, despacho e suporte — complexidade e risco muito acima do necessário — descartada.
- **Configurável (próprios ou terceiros)**: deixa a porta aberta, mas não para agora.

## Consequências

- Sem marketplace de motoristas: não há despacho, pagamento de corridas nem seguro da plataforma.
- A responsabilidade operacional e legal sobre o carro fica com o lava-car (ver [ADR-0010](0010-vistoria-com-fotos-e-termos.md)).
- Precisamos de um app para a equipe, com login, lista do dia e avanço de etapas.
- A capacidade de busca é limitada pelo número de motoristas do lava-car (afeta P6 e P7).
