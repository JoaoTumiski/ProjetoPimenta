# equipe

O que a equipe do lava-car faz no app. Por enquanto: ver os pedidos dos clientes e **confirmar ou recusar** com motivo. Depois: lista do dia, iniciar o atendimento, avançar etapa e vistoria com fotos.

## Como usar

```tsx
const agenda = useAgendaDaEquipe();   // todos os agendamentos do lava-car, com cliente e carro; atualiza a cada 10 s
const confirmar = useConfirmarPedido(); // confirmar.mutate(agendamentoId)
const recusar = useRecusarPedido();     // recusar.mutate({ agendamentoId, motivo })

<CartaoPedido item={item} acoes={<Botoes />} />  // quem, quando, carro, serviços, onde e total; botão do WhatsApp
<ModalRecusa visivel nomeDoCliente="João" aoRecusar={(motivo) => ...} aoFechar={...} enviando={false} erro={null} />
```

Responder um pedido atualiza a agenda, os agendamentos e as vagas (recusar libera a vaga).

## Dependências

- Depende de: `services` (`equipe.listarAgenda`, `confirmar`, `recusar`), `@pimenta/shared` (`ItemDaAgenda`, `recusaSchema`, `MOTIVOS_RECUSA`).
- Usado por: tela `Pedidos` e o layout `src/app/(equipe)` (contador de pendentes na aba).

## Decisões relevantes

- O lava-car confirma ou recusa cada pedido; pendente segura a vaga e expira 1h antes: [ADR-0031](../../../../../docs/adr/0031-agendamento-confirmado-pelo-lava-car.md)
- Equipe no mesmo app, em outro grupo de rotas protegido pelo papel: [ADR-0033](../../../../../docs/adr/0033-navegacao-e-estilo-do-app.md)
