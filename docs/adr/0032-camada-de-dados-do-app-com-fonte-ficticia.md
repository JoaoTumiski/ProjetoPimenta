# 0032. Camada de dados do app atrás de uma interface, com fonte fictícia até a API existir

Status: Aceito

## Contexto

O app do cliente foi construído antes da API, para validar o produto no celular com dados de mentira. As telas precisam funcionar igual quando a API chegar, sem reescrita, e os dados precisam seguir os mesmos contratos que a API vai validar (`@pimenta/shared`).

## Decisão

- As telas e os hooks só conhecem a interface **`FonteDeDados`** (`apps/mobile/src/services/fonte-de-dados.ts`). Existe um único ponto de troca, em `services/index.ts`.
- Hoje a implementação é a **fonte fictícia** (`services/mock`): em memória, com um "banco" por lava-car (como o isolamento por tenant da API, [ADR-0015](0015-isolamento-de-tenant-por-coluna.md)), atraso de rede simulado, cópias a cada resposta e as mesmas regras de negócio (validação pelos schemas do shared, vagas, prazos, pedido pendente). Ela também simula o que ainda não existe: a linha do tempo andando e o lava-car confirmando o pedido.
- Quando a API existir, uma fonte HTTP implementa a mesma interface, escolhida por variável de ambiente. O que só existe no protótipo fica em `ferramentasDoPrototipo`, que vira `null` com a API e esconde esses botões.
- O acesso aos dados nas telas passa pelo **TanStack Query**: cache, estados de carregando e erro, invalidação depois de cada ação e consulta repetida onde o status muda sozinho (linha do tempo, pedido pendente). As chaves ficam num lugar só (`services/consultas.ts`).
- Erros que podem ser mostrados ao cliente como estão são `ErroDeNegocio`; o resto vira uma mensagem genérica.

Alternativas consideradas:

- **Esperar a API para fazer o app**: atrasaria a validação do produto — descartada.
- **Mock no nível do HTTP (MSW ou servidor falso)**: mais fiel à rede, mas exigiria definir as rotas antes de validar as telas — descartada por ora.
- **Estado global próprio (Context/Redux) em vez do TanStack Query**: obrigaria a reimplementar cache, repetição e estados de carregamento — descartada.

## Consequências

- O app inteiro pode ser demonstrado no Expo Go sem servidor; a API nasce com o contrato já exercitado pelas telas.
- A fonte fictícia tem regras de negócio duplicadas da futura API; para não divergir, as regras ficam no `@pimenta/shared` (`calcularOrcamento`, `podeCancelar`, `pedidoExpirou`...) e as duas usam as mesmas funções.
- A sessão fica só em memória no protótipo; guardar o login no aparelho entra junto com a autenticação real ([ADR-0019](0019-login-com-email-e-senha.md)).
- Trocar para a API exige implementar a fonte HTTP e testar contra ela; as telas não mudam.
