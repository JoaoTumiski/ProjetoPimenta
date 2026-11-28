import Ionicons from "@expo/vector-icons/Ionicons";
import { formatarCentavos, formatarDiaEHora, nomeDoCarro, type Agendamento, type Carro } from "@pimenta/shared";
import { View } from "react-native";
import { Cartao, Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";
import { SeloStatus } from "./SeloStatus";

/** Um agendamento futuro: status, quando, qual carro, quais serviços, se é com busca e o total. */
export function CartaoAgendamento({
  agendamento,
  carro,
  onPress,
}: {
  agendamento: Agendamento;
  carro: Carro | undefined;
  onPress?: () => void;
}) {
  const tema = useTema();
  const comBusca = agendamento.tipoAtendimento === "com_busca";

  return (
    <Cartao onPress={onPress} style={{ flexDirection: "row", gap: tema.espacos.md }}>
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: tema.raios.md,
          backgroundColor: tema.cores.primariaSuave,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name="calendar-outline" size={22} color={tema.cores.primaria} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <SeloStatus status={agendamento.status} />
        <Texto variante="destaque" style={{ marginTop: 2 }}>
          {formatarDiaEHora(agendamento.inicio)}
        </Texto>
        {agendamento.motivoRecusa ? (
          <Texto variante="legenda" cor="erro">
            {agendamento.motivoRecusa}
          </Texto>
        ) : null}
        {carro ? (
          <Texto variante="legenda" cor="textoSuave">
            {nomeDoCarro(carro)} · {carro.placa}
          </Texto>
        ) : null}
        <Texto variante="legenda">{agendamento.servicos.map((item) => item.nome).join(" + ")}</Texto>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 2 }}>
          <Texto variante="legenda" cor="textoSuave">
            {comBusca ? "Buscamos em casa" : "Você leva o carro"}
          </Texto>
          <Texto variante="legenda" cor="primaria" style={{ fontWeight: "700" }}>
            {formatarCentavos(agendamento.totalCentavos)}
          </Texto>
        </View>
      </View>
      {onPress ? (
        <Ionicons name="chevron-forward" size={20} color={tema.cores.textoSuave} style={{ alignSelf: "center" }} />
      ) : null}
    </Cartao>
  );
}
