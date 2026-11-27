# 0003. White-label por lava-car em arquitetura multi-tenant

Status: Aceito

## Contexto

O produto é vendido de forma customizada a lava-cars da mesma região, que competem entre si. Cada um quer que o cliente final veja a marca dele, não a de uma plataforma de terceiros.

## Decisão

Cada lava-car é um **tenant** com identidade própria (nome, logo, cores), sobre **um único código-base e um único back-end**. O cliente final vê apenas a marca do lava-car.

Alternativas consideradas:

- **Marketplace com app único** (cliente escolhe o lava-car): exigiria volume e colocaria lava-cars concorrentes na mesma tela, o que dificulta a venda B2B — descartada por ora.
- **Instalações separadas por cliente**: máxima customização, mas inviável de manter sozinho — descartada.

## Consequências

- Alinha com o discurso de venda ("seu app, sua marca") e evita a concorrência direta na mesma tela.
- Toda tabela e toda consulta precisam respeitar o tenant desde o início; um vazamento entre tenants é o pior erro possível. A estratégia de isolamento está em aberto (T3).
- Surgem decisões de distribuição: domínio por tenant (T2) e um app por loja ou app único com tema (T1).
- Marca da plataforma fica quase invisível; a aquisição de clientes finais depende do lava-car.
