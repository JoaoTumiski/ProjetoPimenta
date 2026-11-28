import { StyleSheet } from "react-native";
import type { Tema } from "../../features/lava-car/tema";

export function criarEstilos(tema: Tema) {
  return StyleSheet.create({
    base: {
      minHeight: 52,
      borderRadius: tema.raios.md,
      paddingHorizontal: tema.espacos.xl,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: tema.espacos.sm,
    },
    primario: { backgroundColor: tema.cores.primaria },
    secundario: {
      backgroundColor: tema.cores.superficie,
      borderWidth: 1.5,
      borderColor: tema.cores.primaria,
    },
    texto: { backgroundColor: "transparent", minHeight: 44 },
    pressionado: { opacity: 0.75 },
    desabilitado: { opacity: 0.45 },
    rotulo: { ...tema.tipografia.destaque },
  });
}
