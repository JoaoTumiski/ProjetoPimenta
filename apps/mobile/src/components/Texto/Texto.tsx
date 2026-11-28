import { Text, type TextProps } from "react-native";
import { useTema, type Cor, type VarianteTexto } from "../../features/lava-car/tema";

export interface TextoProps extends TextProps {
  variante?: VarianteTexto;
  cor?: Cor;
  centralizado?: boolean;
}

export function Texto({ variante = "corpo", cor = "texto", centralizado, style, ...props }: TextoProps) {
  const tema = useTema();
  return (
    <Text
      style={[
        tema.tipografia[variante],
        { color: tema.cores[cor] },
        centralizado && { textAlign: "center" },
        style,
      ]}
      {...props}
    />
  );
}
