# equipe

O que a equipe do lava-car faz no app: **confirmar ou recusar** os pedidos com motivo, ver o dia, **iniciar** o atendimento e **avançar a etapa** com um toque. A **vistoria** está só simulada (veja abaixo).

## Como usar

```tsx
const agenda = useAgendaDaEquipe();   // todos os agendamentos do lava-car, com cliente e carro; atualiza a cada 10 s
const confirmar = useConfirmarPedido(); // confirmar.mutate(agendamentoId)
const recusar = useRecusarPedido();     // recusar.mutate({ agendamentoId, motivo })
const iniciar = useIniciarAtendimento(); // iniciar.mutate(agendamentoId) — só confirmado
const avancar = useAvancarEtapa();       // avancar.mutate(atendimentoId); na última etapa, o agendamento vira concluído

<CartaoPedido item={item} acoes={<Botoes />} />  // quem, quando, carro, serviços, onde (com "Ver no mapa") e total; WhatsApp
<PainelDoAtendimento atendimentoId={id} />        // etapa atual, barra e o botão "Avançar para: Lavando"
<ModalRecusa visivel nomeDoCliente="João" aoRecusar={(motivo) => ...} aoFechar={...} enviando={false} erro={null} />
```

Responder um pedido atualiza a agenda, os agendamentos e as vagas (recusar libera a vaga).

## Vistoria simulada

`vistoria-simulada.ts` + `ModalVistoria`: só a logística, para a demonstração. Na etapa de **entrada** (com busca: "Chegamos"; sem busca: "Na fila") e na de **saída** (com busca: "Entregando"; sem busca: "Pronto"), o cartão em andamento mostra "Fazer vistoria de entrada/saída". Tocar em cada ângulo (frente, traseira, laterais, painel) marca **"Foto tirada"**, sem abrir a câmera e sem guardar foto. Não trava o "Avançar". A vistoria de verdade (câmera, fotos para o cliente, armazenamento, termos) fica para depois ([ADR-0010](../../../../../docs/adr/0010-vistoria-com-fotos-e-termos.md)).

## Dependências

- Depende de: `services` (`equipe.listarAgenda`, `confirmar`, `recusar`), `@pimenta/shared` (`ItemDaAgenda`, `recusaSchema`, `MOTIVOS_RECUSA`).
- Usado por: telas `Hoje` e `Pedidos` e o layout `src/app/(equipe)` (contador de pendentes na aba).

As regras de iniciar e avançar (`iniciarAtendimento`, `avancarAtendimento`) e o link do mapa (`linkDoMapa`) ficam no `@pimenta/shared`, para a API usar as mesmas.

## Decisões relevantes

- O lava-car confirma ou recusa cada pedido; pendente segura a vaga e expira 1h antes: [ADR-0031](../../../../../docs/adr/0031-agendamento-confirmado-pelo-lava-car.md)
- Status avançado à mão, um toque por etapa: [ADR-0007](../../../../../docs/adr/0007-status-manual-com-automacao-parcial.md)
- Equipe no mesmo app, em outro grupo de rotas protegido pelo papel: [ADR-0033](../../../../../docs/adr/0033-navegacao-e-estilo-do-app.md)
