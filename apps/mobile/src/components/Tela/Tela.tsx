import { useState, type ReactNode } from "react";
import { RefreshControl, ScrollView, View, type StyleProp, type ViewStyle } from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";
import { useTema } from "../../features/lava-car/tema";

export interface TelaProps {
  children: ReactNode;
  /** Com rolagem por padrão; desligue para telas que controlam o próprio layout. */
  rolavel?: boolean;
  /** Bordas que respeitam a área segura (notch, barra inferior). */
  bordas?: Edge[];
  /** Ativa o "puxar para atualizar" (só em telas com rolagem). */
  aoAtualizar?: () => Promise<unknown>;
  /** Fica fixo embaixo, fora da rolagem (ex.: total e botão de continuar). */
  rodape?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** Contêiner base de toda tela: fundo do tema, área segura e espaçamento padrão. */
export function Tela({ children, rolavel = true, bordas = ["top", "bottom"], aoAtualizar, rodape, style }: TelaProps) {
  const tema = useTema();
  const [atualizando, setAtualizando] = useState(false);
  const conteudo: StyleProp<ViewStyle> = [{ padding: tema.espacos.lg, gap: tema.espacos.lg }, style];

  const atualizar = async () => {
    if (!aoAtualizar) return;
    setAtualizando(true);
    try {
      await aoAtualizar();
    } finally {
      setAtualizando(false);
    }
  };

  return (
    <SafeAreaView edges={bordas} style={{ flex: 1, backgroundColor: tema.cores.fundo }}>
      {rolavel ? (
        <ScrollView
          contentContainerStyle={conteudo}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            aoAtualizar ? (
              <RefreshControl refreshing={atualizando} onRefresh={atualizar} tintColor={tema.cores.primaria} />
            ) : undefined
          }
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, conteudo]}>{children}</View>
      )}
      {rodape ? (
        <View
          style={{
            paddingHorizontal: tema.espacos.lg,
            paddingTop: tema.espacos.md,
            paddingBottom: tema.espacos.sm,
            gap: tema.espacos.sm,
            borderTopWidth: 1,
            borderTopColor: tema.cores.borda,
            backgroundColor: tema.cores.superficie,
          }}
        >
          {rodape}
        </View>
      ) : null}
    </SafeAreaView>
  );
}
