# auth

Sessão do app: qual lava-car (tenant) está em uso e quem entrou, com o **papel** (cliente ou equipe). Escolher o lava-car aplica a marca dele no app inteiro.

## Como usar

```tsx
const { lavaCar, sessao, escolherLavaCar, iniciarSessao, sair, trocarLavaCar } = useSessao();
const entrar = useEntrar(); // entrar.mutate({ email, senha }) no lava-car escolhido
```

`ProvedorSessao` fica no `src/app/_layout.tsx`. O layout usa `lavaCar` e `sessao.usuario.papel` para decidir quais telas existem (`Stack.Protected`): abas do cliente ou abas da equipe. `sair` limpa o cache do TanStack Query, porque os dados eram do cliente que saiu.

## Dependências

- Depende de: `lava-car/tema` (aplicar a marca), `services` (`auth.entrar`).
- Usado por: todas as telas que precisam do lava-car ou do cliente.

## Decisões relevantes

- Login por e-mail e senha: [ADR-0019](../../../../../docs/adr/0019-login-com-email-e-senha.md). O login é por lava-car: o mesmo e-mail pode ser cliente de dois lava-cars.
- No protótipo a sessão fica só em memória; guardar no aparelho entra com a autenticação real ([ADR-0032](../../../../../docs/adr/0032-camada-de-dados-do-app-com-fonte-ficticia.md)).
