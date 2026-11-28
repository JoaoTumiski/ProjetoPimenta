# agendamento

Pedido de agendamento do cliente e tudo o que vem depois: listar, cancelar e acompanhar a resposta do lava-car. As regras do formulário em passos ficam aqui, fora da tela, para serem testadas sem interface.

## Como usar

```ts
const agendamentos = useAgendamentos();      // consulta de novo a cada 5 s enquanto houver pedido pendente
const agendar = useAgendar();                // agendar.mutate(montarPedido(rascunho, lavaCar.cidade))
const cancelar = useCancelarAgendamento();   // cancelar.mutate(agendamentoId)
const horarios = useHorarios("2026-12-01");  // vagas de um dia
const gps = useLocalizacaoAtual();           // gps.mutate() → rua, número, bairro, cidade e coordenadas
```

- `rascunho.ts`: os passos (`PASSOS`), o que falta em cada um (`errosDoPasso`) e a montagem do pedido (`montarPedido`). A cidade do endereço é sempre a do lava-car.
- **Avisos e observações** (no resumo): o cliente marca avisos prontos (`AVISOS_DO_CARRO` do shared: corta-corrente, alarme ou chave presencial, cadeirinha, objetos no carro, risco ou amassado, pelo de animal) e escreve um texto livre de até 500 caracteres. `CamposObservacao` coleta; `AvisosDoPedido` mostra em amarelo no detalhe do cliente e no cartão da equipe.
- `localizacao.ts`: converte o endereço que o celular devolve para os campos do formulário e compara cidades sem acento.
- Componentes: `CartaoAgendamento`, `SeloStatus`, `ResumoValores`, `InfoAgendamento`, `EscolhaDia`, `GradeHorarios`, `CamposEndereco`, `CamposObservacao`, `AvisosDoPedido`.

## Dependências

- Depende de: `services` (fonte de dados), `@pimenta/shared` (schemas, `calcularOrcamento`, `podeCancelar`, `pedidoExpirou`), `expo-location` (só no `useLocalizacaoAtual`).
- Usado por: telas `Agendar`, `DetalheAgendamento` e `Inicio`.

## Decisões relevantes

- Serviços avulsos e preço por porte: [ADR-0026](../../../../../docs/adr/0026-mvp-sem-assinatura-servicos-avulsos.md)
- Taxa de busca fixa: [ADR-0028](../../../../../docs/adr/0028-taxa-de-busca-fixa-por-lava-car.md)
- Endereço pelo GPS: [ADR-0030](../../../../../docs/adr/0030-endereco-de-busca-pela-localizacao-do-celular.md)
- Pedido confirmado pelo lava-car (pendente segura a vaga e expira 1 h antes): [ADR-0031](../../../../../docs/adr/0031-agendamento-confirmado-pelo-lava-car.md)
