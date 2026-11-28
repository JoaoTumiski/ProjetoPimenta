import Ionicons from "@expo/vector-icons/Ionicons";
import { nomeDoCarro, ROTULOS_PORTE, type Carro } from "@pimenta/shared";
import { View } from "react-native";
import { Cartao, Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";

/** Um carro do cliente: nome, cor, placa e porte (o porte define o preço dos serviços). */
export function CartaoCarro({ carro }: { carro: Carro }) {
  const tema = useTema();

  return (
    <Cartao style={{ flexDirection: "row", alignItems: "center", gap: tema.espacos.md }}>
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: tema.raios.pilula,
          backgroundColor: tema.cores.primariaSuave,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name="car-sport" size={22} color={tema.cores.primaria} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Texto variante="destaque">{nomeDoCarro(carro)}</Texto>
        <Texto variante="legenda" cor="textoSuave">
          {carro.apelido ? `${carro.marca} ${carro.modelo} · ` : ""}
          {carro.cor} · {carro.placa}
        </Texto>
        <Texto variante="legenda" cor="primaria" style={{ fontWeight: "600" }}>
          Porte {ROTULOS_PORTE[carro.porte].toLowerCase()}
        </Texto>
      </View>
    </Cartao>
  );
}
