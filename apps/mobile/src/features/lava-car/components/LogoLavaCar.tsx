import { Image, Text, View } from "react-native";
import { useTema } from "../tema";

/** Logo do lava-car; sem logo cadastrado, mostra as iniciais na cor do tema. */
export function LogoLavaCar({ nome, tamanho = 72 }: { nome: string; tamanho?: number }) {
  const tema = useTema();
  const estiloBase = { width: tamanho, height: tamanho, borderRadius: tamanho / 2 };

  if (tema.logoUrl) {
    return <Image source={{ uri: tema.logoUrl }} style={estiloBase} accessibilityLabel={`Logo do ${nome}`} />;
  }

  const iniciais = nome
    .split(/\s+/)
    .filter((parte) => /^[A-Za-zÀ-ú]/.test(parte))
    .slice(0, 2)
    .map((parte) => parte[0]!.toUpperCase())
    .join("");

  return (
    <View
      accessibilityLabel={`Logo do ${nome}`}
      style={[estiloBase, { backgroundColor: tema.cores.primaria, alignItems: "center", justifyContent: "center" }]}
    >
      <Text style={{ color: tema.cores.sobrePrimaria, fontSize: tamanho * 0.38, fontWeight: "700" }}>{iniciais}</Text>
    </View>
  );
}
