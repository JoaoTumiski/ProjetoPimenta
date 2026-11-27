# 0021. Entrada do cliente no lava-car por link/QR e código

Status: Aceito

## Contexto

Com um único app nativo e tema por tenant ([ADR-0014](0014-app-nativo-unico-com-tema-por-tenant.md)), o app precisa descobrir a qual lava-car o cliente pertence. Mostrar uma lista de lava-cars conflitaria com o white-label.

## Decisão

O cliente entra no lava-car por **link ou QR code** do lava-car. No PWA, o link já abre o tenant pelo seu endereço. No app nativo, o link/QR abre o tenant diretamente (deep link) e há também a opção de **digitar um código curto** do lava-car. A divulgação do link e do QR é responsabilidade do lava-car.

Alternativas consideradas:

- **Lista de lava-cars**: aproxima de um marketplace e expõe concorrentes entre si — descartada.
- **Só por link**: quem baixa o app sem link fica sem saída — descartada.

## Consequências

- Cada lava-car precisa de um identificador público (subdomínio e código curto) e de material de divulgação (QR, link).
- O app lembra o tenant depois da primeira entrada; trocar de lava-car deve ser possível.
- Cliente que baixa o app na loja sem contexto precisa de uma tela clara pedindo o código.
- Deep links exigem configuração de universal links / app links no app único.
