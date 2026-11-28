import Ionicons from "@expo/vector-icons/Ionicons";
import { ehEtapaFinal, progresso, ROTULOS_ETAPA, type Atendimento, type Carro } from "@pimenta/shared";
import { View } from "react-native";
import { Cartao, Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";
import { BarraProgresso } from "./BarraProgresso";

/** Cartão do Início com o atendimento em andamento e a barra; toque abre a linha do tempo completa. */
export function CartaoAtendimentoAtual({
  atendimento,
  carro,
  onPress,
}: {
  atendimento: Atendimento;
  carro: Carro | undefined;
  onPress: () => void;
}) {
  const tema = useTema();
  const terminou = ehEtapaFinal(atendimento.tipoAtendimento, atendimento.etapaAtual);

  return (
    <Cartao onPress={onPress} style={{ gap: tema.espacos.sm }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Texto variante="legenda" cor="primaria" style={{ fontWeight: "700" }}>
          {terminou ? "CONCLUÍDO" : "ACONTECENDO AGORA"}
        </Texto>
        <Ionicons name="chevron-forward" size={18} color={tema.cores.textoSuave} />
      </View>

      <Texto variante="subtitulo">{ROTULOS_ETAPA[atendimento.etapaAtual]}</Texto>
      {carro ? (
        <Texto cor="textoSuave">
          {carro.marca} {carro.modelo} · {carro.placa}
        </Texto>
      ) : null}

      <View style={{ marginTop: tema.espacos.xs }}>
        <BarraProgresso valor={progresso(atendimento.tipoAtendimento, atendimento.etapaAtual)} />
      </View>

      {atendimento.motorista && !terminou ? (
        <Texto variante="legenda" cor="textoSuave">
          Motorista: {atendimento.motorista.nome}
        </Texto>
      ) : null}
    </Cartao>
  );
}
