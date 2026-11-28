import Ionicons from "@expo/vector-icons/Ionicons";
import { ROTULOS_AVISO, type Agendamento } from "@pimenta/shared";
import { View } from "react-native";
import { Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";

/** Avisos e observações do cliente, em destaque amarelo. Sem nenhum, não aparece. */
export function AvisosDoPedido({ agendamento }: { agendamento: Pick<Agendamento, "avisos" | "observacoes"> }) {
  const tema = useTema();
  const { avisos, observacoes } = agendamento;
  if (avisos.length === 0 && !observacoes) return null;

  return (
    <View
      style={{
        gap: tema.espacos.xs,
        padding: tema.espacos.md,
        borderRadius: tema.raios.md,
        borderWidth: 1,
        borderColor: tema.cores.alerta,
        backgroundColor: tema.cores.superficie,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: tema.espacos.xs }}>
        <Ionicons name="warning" size={16} color={tema.cores.alerta} />
        <Texto variante="legenda" cor="alerta" style={{ fontWeight: "700" }}>
          Avisos do cliente
        </Texto>
      </View>
      {avisos.length > 0 ? (
        <Texto variante="legenda" style={{ fontWeight: "600" }}>
          {avisos.map((aviso) => ROTULOS_AVISO[aviso]).join(" · ")}
        </Texto>
      ) : null}
      {observacoes ? <Texto variante="legenda">{observacoes}</Texto> : null}
    </View>
  );
}
