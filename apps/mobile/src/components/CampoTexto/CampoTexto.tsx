import { useState, type ComponentRef, type Ref } from "react";
import { Text, TextInput, View, type TextInputProps } from "react-native";
import { useTema } from "../../features/lava-car/tema";

export type ReferenciaCampo = ComponentRef<typeof TextInput>;

export interface CampoTextoProps extends TextInputProps {
  rotulo: string;
  ref?: Ref<ReferenciaCampo>;
  /** Mensagem de erro abaixo do campo; deixa a borda vermelha. */
  erro?: string | null;
}

export function CampoTexto({ rotulo, erro, ref, style, onFocus, onBlur, ...props }: CampoTextoProps) {
  const tema = useTema();
  const [focado, setFocado] = useState(false);
  const corDaBorda = erro ? tema.cores.erro : focado ? tema.cores.primaria : tema.cores.borda;

  return (
    <View style={{ gap: tema.espacos.xs }}>
      <Text style={[tema.tipografia.legenda, { color: tema.cores.textoSuave, fontWeight: "600" }]}>{rotulo}</Text>
      <TextInput
        ref={ref}
        accessibilityLabel={rotulo}
        placeholderTextColor={tema.cores.textoSuave}
        onFocus={(e) => {
          setFocado(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocado(false);
          onBlur?.(e);
        }}
        style={[
          tema.tipografia.corpo,
          {
            minHeight: 52,
            paddingHorizontal: tema.espacos.lg,
            borderRadius: tema.raios.md,
            borderWidth: 1.5,
            borderColor: corDaBorda,
            backgroundColor: tema.cores.superficie,
            color: tema.cores.texto,
          },
          style,
        ]}
        {...props}
      />
      {erro ? <Text style={[tema.tipografia.legenda, { color: tema.cores.erro }]}>{erro}</Text> : null}
    </View>
  );
}
