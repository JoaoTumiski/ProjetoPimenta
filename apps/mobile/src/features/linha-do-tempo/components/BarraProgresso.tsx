import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { useTema } from "../../lava-car/tema";

/** Barra horizontal da linha do tempo; anima quando a etapa avança. */
export function BarraProgresso({ valor, altura = 8 }: { valor: number; altura?: number }) {
  const tema = useTema();
  const largura = useRef(new Animated.Value(valor)).current;

  useEffect(() => {
    Animated.timing(largura, { toValue: valor, duration: 450, useNativeDriver: false }).start();
  }, [largura, valor]);

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(valor * 100) }}
      style={{
        height: altura,
        borderRadius: tema.raios.pilula,
        backgroundColor: tema.cores.primariaSuave,
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={{
          height: "100%",
          borderRadius: tema.raios.pilula,
          backgroundColor: tema.cores.primaria,
          width: largura.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }),
        }}
      />
    </View>
  );
}
