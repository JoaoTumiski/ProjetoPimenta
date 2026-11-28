import { formatarDiaEHora, formatarEndereco, nomeDoCarro, podeCancelar, PRAZO_RESPOSTA_HORAS } from "@pimenta/shared";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, Alert, Linking, View } from "react-native";
import { Botao, Cartao, Tela, Texto } from "../../components";
import { InfoAgendamento } from "../../features/agendamento/components/InfoAgendamento";
import { ResumoValores } from "../../features/agendamento/components/ResumoValores";
import { SeloStatus } from "../../features/agendamento/components/SeloStatus";
import { useAgendamentos, useCancelarAgendamento } from "../../features/agendamento/hooks/useAgenda";
import { useSessao } from "../../features/auth/ProvedorSessao";
import { useCarros } from "../../features/carros/hooks/useCarros";
import { useTema } from "../../features/lava-car/tema";
import { ferramentasDoPrototipo, mensagemDeErro } from "../../services";

/**
 * Um agendamento com tudo o que foi combinado, o que o status significa
 * (ADR-0031) e, quando dá, o botão de cancelar.
 */
export function DetalheAgendamento() {
  const tema = useTema();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { lavaCar } = useSessao();
  const agendamentos = useAgendamentos();
  const carros = useCarros();
  const cancelar = useCancelarAgendamento();

  if (agendamentos.isPending) {
    return (
      <Tela bordas={["bottom"]}>
        <ActivityIndicator color={tema.cores.primaria} style={{ marginTop: tema.espacos.xxl }} />
      </Tela>
    );
  }

  const agendamento = agendamentos.data?.find((a) => a.id === id);
  if (!agendamento || !lavaCar) {
    return (
      <Tela bordas={["bottom"]}>
        <Texto cor="textoSuave">Agendamento não encontrado.</Texto>
      </Tela>
    );
  }

  const carro = carros.data?.find((c) => c.id === agendamento.carroId);
  const prazo = lavaCar.prazoCancelamentoHoras;
  const pendente = agendamento.status === "pendente";
  const cancelavel = podeCancelar(agendamento, prazo);
  const quando = formatarDiaEHora(agendamento.inicio);
  const telefone = lavaCar.telefone;
  const prototipo = ferramentasDoPrototipo;

  const confirmarCancelamento = () =>
    Alert.alert(
      pendente ? "Cancelar pedido?" : "Cancelar agendamento?",
      `${quando}. O horário fica livre para outra pessoa.`,
      [
        { text: "Manter", style: "cancel" },
        {
          text: pendente ? "Cancelar pedido" : "Cancelar agendamento",
          style: "destructive",
          onPress: () => cancelar.mutate(agendamento.id, { onSuccess: () => router.back() }),
        },
      ],
    );

  return (
    <Tela bordas={["bottom"]} aoAtualizar={() => agendamentos.refetch()}>
      <Cartao style={{ gap: tema.espacos.md }}>
        <View style={{ gap: tema.espacos.xs }}>
          <SeloStatus status={agendamento.status} />
          <Texto variante="subtitulo">{quando}</Texto>
          <ExplicacaoDoStatus
            status={agendamento.status}
            motivo={agendamento.motivoRecusa}
          />
        </View>
        {carro ? <InfoAgendamento rotulo="Carro" valor={`${nomeDoCarro(carro)} · ${carro.placa}`} /> : null}
        <InfoAgendamento
          rotulo={agendamento.endereco ? "Buscamos em" : "Atendimento"}
          valor={agendamento.endereco ? formatarEndereco(agendamento.endereco) : "Você leva o carro até o lava-car"}
        />
      </Cartao>

      {agendamento.status === "recusado" ? (
        <Botao titulo="Pedir outro horário" onPress={() => router.replace("/agendar")} />
      ) : null}

      {agendamento.status === "em_andamento" && agendamento.atendimentoId ? (
        <Botao
          titulo="Acompanhar lavagem"
          onPress={() =>
            router.push({ pathname: "/atendimento/[id]", params: { id: agendamento.atendimentoId! } })
          }
        />
      ) : null}

      <ResumoValores
        itens={agendamento.servicos}
        taxaBuscaCentavos={agendamento.taxaBuscaCentavos}
        totalCentavos={agendamento.totalCentavos}
      />
      <Texto variante="legenda" cor="textoSuave" centralizado>
        O pagamento é feito na hora, direto ao lava-car (Pix, cartão ou dinheiro).
      </Texto>

      {cancelavel ? (
        <View style={{ gap: tema.espacos.xs }}>
          <Botao
            titulo={pendente ? "Cancelar pedido" : "Cancelar agendamento"}
            variante="secundario"
            carregando={cancelar.isPending}
            onPress={confirmarCancelamento}
          />
          {!pendente ? (
            <Texto variante="legenda" cor="textoSuave" centralizado>
              Você pode cancelar pelo app até {prazo}h antes do horário.
            </Texto>
          ) : null}
        </View>
      ) : agendamento.status === "confirmado" ? (
        <Texto variante="legenda" cor="textoSuave" centralizado>
          O prazo para cancelar pelo app ({prazo}h antes) já passou. Fale com o lava-car.
        </Texto>
      ) : null}
      {cancelar.error ? <Texto cor="erro">{mensagemDeErro(cancelar.error)}</Texto> : null}

      {telefone && (pendente || agendamento.status === "confirmado") ? (
        <Botao
          titulo={`Ligar para o lava-car · ${telefone}`}
          variante="texto"
          onPress={() => void Linking.openURL(`tel:${telefone.replace(/\D/g, "")}`)}
        />
      ) : null}

      {prototipo && pendente ? (
        <Cartao style={{ gap: tema.espacos.sm, borderStyle: "dashed" }}>
          <Texto variante="legenda" cor="textoSuave">
            Só no protótipo: faça o papel do lava-car. Sem resposta, ele confirma sozinho em uns 20 segundos.
          </Texto>
          <View style={{ flexDirection: "row", gap: tema.espacos.sm }}>
            <Botao
              titulo="Confirmar"
              variante="secundario"
              style={{ flex: 1 }}
              onPress={() => {
                prototipo.responderPedido(agendamento.id, "confirmar");
                void agendamentos.refetch();
              }}
            />
            <Botao
              titulo="Recusar"
              variante="secundario"
              style={{ flex: 1 }}
              onPress={() => {
                prototipo.responderPedido(agendamento.id, "recusar");
                void agendamentos.refetch();
              }}
            />
          </View>
        </Cartao>
      ) : null}
    </Tela>
  );
}

function ExplicacaoDoStatus({ status, motivo }: { status: string; motivo: string | null }) {
  switch (status) {
    case "pendente":
      return (
        <Texto variante="legenda" cor="textoSuave">
          O lava-car ainda vai confirmar. O horário fica guardado para você; se ele não responder até{" "}
          {PRAZO_RESPOSTA_HORAS}h antes, o pedido expira.
        </Texto>
      );
    case "confirmado":
      return (
        <Texto variante="legenda" cor="textoSuave">
          O lava-car confirmou. É só aguardar o horário.
        </Texto>
      );
    case "recusado":
      return (
        <Texto variante="legenda" cor="erro">
          {motivo ?? "O lava-car recusou o pedido."}
        </Texto>
      );
    default:
      return null;
  }
}
