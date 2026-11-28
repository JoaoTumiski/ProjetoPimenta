import { ehEtapaFinal, progresso, proximaEtapa, ROTULOS_ETAPA } from "@pimenta/shared";
import { ActivityIndicator, View } from "react-native";
import { Botao, Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";
import { BarraProgresso } from "../../linha-do-tempo/components/BarraProgresso";
import { useAtendimento } from "../../linha-do-tempo/hooks/useAtendimento";
import { mensagemDeErro } from "../../../services";
import { useAvancarEtapa } from "../hooks/useAgendaDaEquipe";

/**
 * Etapa atual de um atendimento e o botão grande para a próxima: um toque por
 * etapa (ADR-0007). O cliente vê a mudança na linha do tempo dele.
 */
export function PainelDoAtendimento({ atendimentoId }: { atendimentoId: string }) {
  const tema = useTema();
  const atendimento = useAtendimento(atendimentoId);
  const avancar = useAvancarEtapa();

  if (!atendimento.data) {
    return <ActivityIndicator color={tema.cores.primaria} />;
  }

  const { tipoAtendimento, etapaAtual } = atendimento.data;
  const proxima = proximaEtapa(tipoAtendimento, etapaAtual);
  const terminou = ehEtapaFinal(tipoAtendimento, etapaAtual);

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
