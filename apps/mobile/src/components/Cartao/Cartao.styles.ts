import { StyleSheet } from "react-native";
import type { Tema } from "../../features/lava-car/tema";

export function criarEstilos(tema: Tema) {
  return StyleSheet.create({
    cartao: {
      backgroundColor: tema.cores.superficie,
      borderRadius: tema.raios.lg,
      padding: tema.espacos.lg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: tema.cores.borda,
      shadowColor: "#000000",
      shadowOpacity: 0.06,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
    pressionado: { opacity: 0.85 },
  });
}
