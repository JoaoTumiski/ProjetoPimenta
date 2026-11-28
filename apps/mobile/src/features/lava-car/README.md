# lava-car

Identidade do lava-car (tenant) no app: o tema com a cor e o logo dele, e a busca pelo código de entrada.

## Como usar

```tsx
const tema = useTema();                    // tema.cores.primaria, tema.espacos.md, tema.tipografia.titulo...
const estilos = useEstilos(criarEstilos);  // StyleSheet criado a partir do tema (src/hooks)
const buscar = useBuscarLavaCar();         // buscar.mutate("BRILHO") → escolhe o lava-car e aplica o tema
<LogoLavaCar nome={lavaCar.nome} tamanho={52} />  // logo ou as iniciais na cor do tema
```

`tema/tema.ts` tem a parte fixa (espaços, raios, tipografia, cores neutras) e `criarTema`, que deriva a cor primária suave a partir da cor do lava-car. Antes de escolher um lava-car, vale o `TEMA_PADRAO` da plataforma.

## Dependências

- Depende de: `services` (`lavaCar.buscarPorCodigo`), `auth` (escolher o lava-car).
- Usado por: todos os componentes e telas (o tema).

## Decisões relevantes

- App único com tema por lava-car: [ADR-0014](../../../../../docs/adr/0014-app-nativo-unico-com-tema-por-tenant.md)
- Entrada por link, QR e código: [ADR-0021](../../../../../docs/adr/0021-entrada-no-lava-car-por-link-qr-e-codigo.md)
- Estilo com StyleSheet e tema por contexto: [ADR-0033](../../../../../docs/adr/0033-navegacao-e-estilo-do-app.md)
