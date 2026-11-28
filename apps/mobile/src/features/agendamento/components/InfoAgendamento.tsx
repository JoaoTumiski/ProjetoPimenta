import { View } from "react-native";
import { Texto } from "../../../components";

/** Par rótulo e valor ("Quando" / "sex, 30 de nov, 10:00"). */
export function InfoAgendamento({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <View style={{ gap: 2 }}>
      <Texto variante="legenda" cor="textoSuave">
        {rotulo}
      </Texto>
      <Texto variante="destaque">{valor}</Texto>
    </View>
  );
}
