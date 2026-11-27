# 0014. App nativo único nas lojas com tema por tenant

Status: Aceito

## Contexto

O produto é white-label ([ADR-0003](0003-white-label-multi-tenant.md)) e terá app nativo ([ADR-0004](0004-pwa-e-app-nativo-desde-o-inicio.md)). Publicar um app por lava-car multiplicaria contas de desenvolvedor, builds e revisões das lojas, além de possivelmente exigir publicação na conta do próprio cliente.

## Decisão

Publicar **um único app nativo** nas lojas, na conta do fundador. O app identifica o lava-car do cliente (por link, código ou escolha) e carrega o tema (nome, logo, cores) daquele tenant em tempo de execução. O PWA continua sendo a porta de entrada com a marca do lava-car.

Alternativas consideradas:

- **Um app por lava-car**: marca própria nas lojas, mas custo operacional e de revisão proporcional ao número de clientes — descartada.
- **Somente PWA white-label**: já coberto como porta de entrada; o app nativo existe pela experiência completa.

## Consequências

- Um único build e uma única revisão por versão; manutenção viável para uma pessoa.
- Na loja, o app aparece com a marca da plataforma, não com a do lava-car; o discurso de venda precisa deixar isso claro.
- O app precisa de um fluxo de entrada no tenant (link/QR do lava-car ou código). Isso é uma decisão de produto a detalhar.
- Se algum cliente grande exigir app próprio, será exceção que exigirá novo ADR.
