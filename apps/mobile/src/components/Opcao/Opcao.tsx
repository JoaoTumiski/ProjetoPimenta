import Ionicons from "@expo/vector-icons/Ionicons";
import type { ReactNode } from "react";
import { Pressable, View, type StyleProp, type ViewStyle } from "react-native";
import { useTema } from "../../features/lava-car/tema";

export interface OpcaoProps {
  selecionada: boolean;
  onPress: () => void;
  /** "unica" (escolhe uma) mostra bolinha; "multipla" mostra caixinha. */
  tipo?: "unica" | "multipla";
  desabilitada?: boolean;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** Cartão que o cliente marca: borda e fundo da cor do lava-car quando selecionado. */
export function Opcao({ selecionada, onPress, tipo = "unica", desabilitada = false, children, style }: OpcaoProps) {
  const tema = useTema();
  const icone =
    tipo === "unica"
      ? selecionada
        ? "radio-button-on"
        : "radio-button-off"
      : selecionada
        ? "checkbox"
        : "square-outline";

  return (
    <Pressable
      accessibilityRole={tipo === "unica" ? "radio" : "checkbox"}
      accessibilityState={{ checked: selecionada, disabled: desabilitada }}
      disabled={desabilitada}
      onPress={onPress}
      style={({ pressed }) => [
        {
          flexDirection: "row",
          alignItems: "center",
          gap: tema.espacos.md,
          padding: tema.espacos.lg,
          borderRadius: tema.raios.lg,
          borderWidth: 1.5,
          borderColor: selecionada ? tema.cores.primaria : tema.cores.borda,
          backgroundColor: selecionada ? tema.cores.primariaSuave : tema.cores.superficie,
        },
        pressed && { opacity: 0.8 },
        desabilitada && { opacity: 0.45 },
        style,
      ]}
    >
      <View style={{ flex: 1, gap: 2 }}>{children}</View>
      <Ionicons name={icone} size={24} color={selecionada ? tema.cores.primaria : tema.cores.textoSuave} />
    </Pressable>
  );
}
