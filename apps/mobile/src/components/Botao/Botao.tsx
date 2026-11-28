import { ActivityIndicator, Pressable, Text, type StyleProp, type ViewStyle } from "react-native";
import { useTema } from "../../features/lava-car/tema";
import { useEstilos } from "../../hooks/useEstilos";
import { criarEstilos } from "./Botao.styles";

export interface BotaoProps {
  titulo: string;
  onPress: () => void;
  variante?: "primario" | "secundario" | "texto";
  carregando?: boolean;
  desabilitado?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Botao({
  titulo,
  onPress,
  variante = "primario",
  carregando = false,
  desabilitado = false,
  style,
}: BotaoProps) {
  const tema = useTema();
  const estilos = useEstilos(criarEstilos);
  const inativo = desabilitado || carregando;
  const corDoRotulo = variante === "primario" ? tema.cores.sobrePrimaria : tema.cores.primaria;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inativo, busy: carregando }}
      disabled={inativo}
      onPress={onPress}
      style={({ pressed }) => [
        estilos.base,
        estilos[variante],
        pressed && estilos.pressionado,
        desabilitado && estilos.desabilitado,
        style,
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={corDoRotulo} />
      ) : (
        <Text style={[estilos.rotulo, { color: corDoRotulo }]}>{titulo}</Text>
      )}
    </Pressable>
  );
}
