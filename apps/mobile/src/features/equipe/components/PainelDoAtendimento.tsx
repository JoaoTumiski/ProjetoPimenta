import Ionicons from "@expo/vector-icons/Ionicons";
import { ehEtapaFinal, progresso, proximaEtapa, ROTULOS_ETAPA } from "@pimenta/shared";
import { useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Botao, Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";
import { BarraProgresso } from "../../linha-do-tempo/components/BarraProgresso";
import { useAtendimento } from "../../linha-do-tempo/hooks/useAtendimento";
import { mensagemDeErro } from "../../../services";
import { useAvancarEtapa } from "../hooks/useAgendaDaEquipe";
import {
  ANGULOS_DA_VISTORIA,
  momentoDaVistoria,
  ROTULOS_MOMENTO,
  useFotosTiradas,
  type MomentoDaVistoria,
} from "../vistoria-simulada";
import { ModalVistoria } from "./ModalVistoria";

/**
 * Etapa atual de um atendimento e o botão grande para a próxima: um toque por
 * etapa (ADR-0007). O cliente vê a mudança na linha do tempo dele.
 */
export function PainelDoAtendimento({
  atendimentoId,
  descricaoDoCarro,
}: {
  atendimentoId: string;
  /** Ex.: "Toyota Corolla · PRB7C88", para o título da vistoria. */
  descricaoDoCarro: string;
}) {
  const tema = useTema();
  const atendimento = useAtendimento(atendimentoId);
  const avancar = useAvancarEtapa();

  if (!atendimento.data) {
    return <ActivityIndicator color={tema.cores.primaria} />;
  }

  const { tipoAtendimento, etapaAtual } = atendimento.data;
  const proxima = proximaEtapa(tipoAtendimento, etapaAtual);
  const terminou = ehEtapaFinal(tipoAtendimento, etapaAtual);
  const momento = momentoDaVistoria(tipoAtendimento, etapaAtual);

  return (
    <View style={{ gap: tema.espacos.sm, marginTop: tema.espacos.xs }}>
      <View style={{ height: 1, backgroundColor: tema.cores.borda }} />
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" }}>
        <Texto variante="legenda" cor="textoSuave">
          Agora
        </Texto>
        <Texto variante="subtitulo" cor={terminou ? "sucesso" : "primaria"}>
          {ROTULOS_ETAPA[etapaAtual]}
        </Texto>
      </View>
      <BarraProgresso valor={progresso(tipoAtendimento, etapaAtual)} />
      {momento ? (
        <Vistoria atendimentoId={atendimentoId} momento={momento} descricaoDoCarro={descricaoDoCarro} />
      ) : null}
      {proxima ? (
        <Botao
          titulo={`Avançar para: ${ROTULOS_ETAPA[proxima]}`}
          carregando={avancar.isPending}
          onPress={() => avancar.mutate(atendimentoId)}
        />
      ) : (
        <Texto cor="sucesso" centralizado style={{ fontWeight: "600" }}>
          Atendimento concluído
        </Texto>
      )}
      {avancar.error ? <Texto cor="erro">{mensagemDeErro(avancar.error)}</Texto> : null}
    </View>
  );
}

/** Nesta etapa a equipe fotografa o carro (simulado por enquanto). Não trava o "Avançar". */
function Vistoria({
  atendimentoId,
  momento,
  descricaoDoCarro,
}: {
  atendimentoId: string;
  momento: MomentoDaVistoria;
  descricaoDoCarro: string;
}) {
  const tema = useTema();
  const [aberta, setAberta] = useState(false);
  const tiradas = useFotosTiradas(atendimentoId, momento).length;
  const total = ANGULOS_DA_VISTORIA.length;
  const feita = tiradas === total;

  return (
    <View style={{ gap: tema.espacos.xs }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: tema.espacos.xs }}>
        <Ionicons
          name={feita ? "checkmark-circle" : "camera-outline"}
          size={18}
          color={feita ? tema.cores.sucesso : tema.cores.alerta}
        />
        <Texto variante="legenda" cor={feita ? "sucesso" : "alerta"} style={{ fontWeight: "600" }}>
          {ROTULOS_MOMENTO[momento]}: {feita ? "feita" : `${tiradas} de ${total} fotos`}
        </Texto>
      </View>
      <Botao
        titulo={feita ? "Ver vistoria" : `Fazer ${ROTULOS_MOMENTO[momento].toLowerCase()}`}
        variante="secundario"
        onPress={() => setAberta(true)}
      />
      <ModalVistoria
        visivel={aberta}
        atendimentoId={atendimentoId}
        momento={momento}
        descricaoDoCarro={descricaoDoCarro}
        aoFechar={() => setAberta(false)}
      />
    </View>
  );
}
