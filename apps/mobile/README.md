# @pimenta/mobile

App nativo em **Expo** (iOS e Android), único nas lojas e com a marca de cada lava-car ([ADR-0014](../../docs/adr/0014-app-nativo-unico-com-tema-por-tenant.md)). Hoje tem o fluxo completo do **cliente**, rodando com **dados fictícios** ([ADR-0032](../../docs/adr/0032-camada-de-dados-do-app-com-fonte-ficticia.md)); as telas da equipe entram depois, no mesmo app.

## Rodar no celular (Expo Go)

Na raiz do monorepo:

```bash
nvm use                # Node 24 (o Expo pede 22.13 ou mais)
corepack enable pnpm   # só na primeira vez em cada versão do Node
pnpm dev:mobile        # sobe o Metro e mostra o QR code
```

Aponte a câmera do iPhone para o QR code (no Android, leia pelo próprio Expo Go). Celular e computador precisam estar na mesma rede; se não estiverem, use `pnpm --filter @pimenta/mobile start:tunel`.

**Conta do Expo por projeto.** Os scripts usam uma pasta própria de configuração do Expo (`~/.expo-pimenta`, via `__UNSAFE_EXPO_HOME_DIRECTORY`), para o login deste projeto não se misturar com o de outros projetos na mesma máquina. O Expo Go exige a **mesma conta** no celular e no computador. Na primeira vez:

```bash
pnpm --filter @pimenta/mobile expo login
```

Depois de instalar uma dependência nativa nova (ex.: `expo-location`), reinicie o `pnpm dev:mobile`. Para instalar uma, use `pnpm --filter @pimenta/mobile expo install <pacote>`, que escolhe a versão compatível com o SDK.

## Usar o protótipo

| Código | Lava-car | O que mostra |
|--------|----------|--------------|
| `BRILHO` | Foz do Iguaçu, azul | Dois carros, busca e entrega (R$ 15), lavagem com busca acontecendo agora, cancelamento até 2h antes |
| `ESPUMA` | Cascavel, verde | Um carro só, **sem busca**, lavagem sem busca acontecendo agora, pedido aguardando confirmação, cancelamento até 24h antes |

Qualquer e-mail e senha entram. Fechar o app volta tudo ao início. O link `pimenta://entrar?codigo=BRILHO` abre a tela Entrar com o código preenchido.

O que só existe no protótipo: a linha do tempo anda sozinha (8 s por etapa, "Recomeçar demonstração"), o lava-car confirma o pedido sozinho em 20 s e o detalhe de um pedido pendente tem os botões **Confirmar** e **Recusar** para fazer o papel do lava-car.

## Telas

| Rota (`src/app`) | Tela (`src/telas`) | Para quê |
|------------------|--------------------|----------|
| `entrar` | `Entrar` | Código do lava-car ([ADR-0021](../../docs/adr/0021-entrada-no-lava-car-por-link-qr-e-codigo.md)) |
| `login` | `Login` | E-mail e senha no lava-car escolhido |
| `(abas)/index` | `Inicio` | "Acontecendo agora", botão Agendar e próximas lavagens com o status do pedido |
| `(abas)/carros` | `Carros` | Carros do cliente e porte de cada um |
| `(abas)/perfil` | `Perfil` | Dados, contato do lava-car, trocar de lava-car, sair |
| `agendar` | `Agendar` | Pedido em 5 passos: carro, serviços, levar ou buscar, dia e horário, resumo |
| `agendamento/[id]` | `DetalheAgendamento` | Status, valores, cancelar e (no protótipo) responder como lava-car |
| `atendimento/[id]` | `Atendimento` | Linha do tempo estilo iFood ([ADR-0017](../../docs/adr/0017-linha-do-tempo-fixa-para-todos.md)) |
| `carro/novo` | `NovoCarro` | Cadastro de carro |

Quem pode ver o quê é decidido no `src/app/_layout.tsx` com `Stack.Protected` ([ADR-0033](../../docs/adr/0033-navegacao-e-estilo-do-app.md)).

## Estrutura

```
src/
├── app/          # rotas do Expo Router (finas: só importam a tela)
├── telas/        # uma pasta por tela; passos e partes que só ela usa ficam dentro
├── features/     # domínio: hooks de dados, componentes e regras de cada assunto
├── components/   # componentes base sem domínio (Texto, Botao, Cartao, CampoTexto, Opcao, Tela)
├── hooks/        # hooks genéricos (useEstilos)
└── services/     # camada de dados: interface, fonte fictícia, chaves do TanStack Query
tests/            # espelha src/ (regras puras e fonte fictícia; sem testes de tela por ora)
```

Cada feature e a camada de dados têm README próprio: [agendamento](src/features/agendamento/README.md), [auth](src/features/auth/README.md), [carros](src/features/carros/README.md), [lava-car](src/features/lava-car/README.md), [linha-do-tempo](src/features/linha-do-tempo/README.md), [servicos](src/features/servicos/README.md), [services](src/services/README.md).

## Comandos

```bash
pnpm --filter @pimenta/mobile typecheck
pnpm --filter @pimenta/mobile test
```

## Decisões

- Camada de dados e fonte fictícia: [ADR-0032](../../docs/adr/0032-camada-de-dados-do-app-com-fonte-ficticia.md)
- Navegação e estilo: [ADR-0033](../../docs/adr/0033-navegacao-e-estilo-do-app.md)
- Tema por lava-car: [ADR-0014](../../docs/adr/0014-app-nativo-unico-com-tema-por-tenant.md)
- Pedido confirmado pelo lava-car: [ADR-0031](../../docs/adr/0031-agendamento-confirmado-pelo-lava-car.md)
- Endereço pelo GPS: [ADR-0030](../../docs/adr/0030-endereco-de-busca-pela-localizacao-do-celular.md)

## Ainda não tem

Login de verdade e sessão guardada no aparelho, cadastro de cliente, recuperação de senha, push, editar ou remover carro, histórico de lavagens e as telas da equipe.
