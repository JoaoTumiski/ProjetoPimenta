import type { ReactNode } from "react";
import { Pressable, View, type StyleProp, type ViewStyle } from "react-native";
import { useEstilos } from "../../hooks/useEstilos";
import { criarEstilos } from "./Cartao.styles";

export interface CartaoProps {
  children: ReactNode;
  /** Com onPress, o cartão vira clicável. */
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function Cartao({ children, onPress, style }: CartaoProps) {
  const estilos = useEstilos(criarEstilos);

  if (!onPress) {
    return <View style={[estilos.cartao, style]}>{children}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [estilos.cartao, pressed && estilos.pressionado, style]}
    >
      {children}
    </Pressable>
  );
}
