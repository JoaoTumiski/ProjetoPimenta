import { PRAZO_RESPOSTA_HORAS, type ItemDaAgenda } from "@pimenta/shared";
import { useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Botao, Tela, Texto } from "../../components";
import { CartaoPedido } from "../../features/equipe/components/CartaoPedido";
import { ModalRecusa } from "../../features/equipe/components/ModalRecusa";
import {
  useAgendaDaEquipe,
  useConfirmarPedido,
  useRecusarPedido,
} from "../../features/equipe/hooks/useAgendaDaEquipe";
import { useTema } from "../../features/lava-car/tema";
import { mensagemDeErro } from "../../services";

/** Pedidos dos clientes esperando a equipe confirmar ou recusar (ADR-0031). */
export function Pedidos() {
  const tema = useTema();
  const agenda = useAgendaDaEquipe();
  const confirmar = useConfirmarPedido();
  const recusar = useRecusarPedido();
  const [recusando, setRecusando] = useState<ItemDaAgenda | null>(null);

  const pendentes = (agenda.data ?? []).filter((item) => item.agendamento.status === "pendente");
  const erroDeConfirmar = mensagemDeErro(confirmar.error);

  return (
    <Tela bordas={["top"]} aoAtualizar={() => agenda.refetch()}>
      <View style={{ gap: 2 }}>
        <Texto variante="titulo">Pedidos</Texto>
        <Texto cor="textoSuave">
          Confirme ou recuse. Sem resposta até {PRAZO_RESPOSTA_HORAS}h antes do horário, o pedido expira sozinho.
        </Texto>
      </View>

      {agenda.isPending ? (
        <ActivityIndicator color={tema.cores.primaria} style={{ marginTop: tema.espacos.xxl }} />
      ) : agenda.isError ? (
        <View style={{ gap: tema.espacos.md }}>
          <Texto cor="textoSuave">{mensagemDeErro(agenda.error)}</Texto>
          <Botao titulo="Tentar de novo" variante="secundario" onPress={() => void agenda.refetch()} />
        </View>
      ) : pendentes.length === 0 ? (
        <Texto cor="textoSuave">Nenhum pedido esperando resposta.</Texto>
      ) : (
        <>
          {erroDeConfirmar ? <Texto cor="erro">{erroDeConfirmar}</Texto> : null}
          {pendentes.map((item) => {
            const id = item.agendamento.id;
            const confirmandoEste = confirmar.isPending && confirmar.variables === id;
            return (
              <CartaoPedido
                key={id}
                item={item}
                acoes={
                  <View style={{ flexDirection: "row", gap: tema.espacos.sm, marginTop: tema.espacos.xs }}>
                    <Botao
                      titulo="Recusar"
                      variante="secundario"
                      style={{ flex: 1 }}
                      desabilitado={confirmandoEste}
                      onPress={() => {
                        recusar.reset();
                        setRecusando(item);
                      }}
                    />
                    <Botao
                      titulo="Confirmar"
                      style={{ flex: 1 }}
                      carregando={confirmandoEste}
                      onPress={() => confirmar.mutate(id)}
                    />
                  </View>
                }
              />
            );
          })}
        </>
      )}

      <ModalRecusa
        // Um modal novo por pedido, para não herdar o motivo escolhido no anterior.
        key={recusando?.agendamento.id ?? "nenhum"}
        visivel={recusando !== null}
        tipoAtendimento={recusando?.agendamento.tipoAtendimento ?? "sem_busca"}
        nomeDoCliente={recusando?.cliente.nome ?? ""}
        enviando={recusar.isPending}
        erro={mensagemDeErro(recusar.error)}
        aoFechar={() => setRecusando(null)}
        aoRecusar={(motivo) =>
          recusando &&
          recusar.mutate(
            { agendamentoId: recusando.agendamento.id, motivo },
            { onSuccess: () => setRecusando(null) },
          )
        }
      />
    </Tela>
  );
}
