import Ionicons from "@expo/vector-icons/Ionicons";
import { linkWhatsApp } from "@pimenta/shared";
import { Linking, Pressable, Text, type StyleProp, type ViewStyle } from "react-native";
import { useTema } from "../../features/lava-car/tema";

/** Verde do WhatsApp, para o botão ser reconhecido de longe. */
const VERDE_WHATSAPP = "#25D366";

export interface BotaoWhatsAppProps {
  telefone: string | null;
  /** Mensagem que já vem escrita na conversa (a pessoa ainda revisa e envia). */
  mensagem?: string;
  /** "botao" ocupa a largura; "icone" é um círculo pequeno, para dentro de cartões. */
  variante?: "botao" | "icone";
  titulo?: string;
  /** Lido pelo leitor de tela (ex.: "Chamar João no WhatsApp"). */
  rotuloAcessivel?: string;
  style?: StyleProp<ViewStyle>;
}

/** Abre a conversa no WhatsApp. Sem telefone válido, não aparece. */
export function BotaoWhatsApp({
  telefone,
  mensagem,
  variante = "botao",
  titulo = "Chamar no WhatsApp",
  rotuloAcessivel,
  style,
}: BotaoWhatsAppProps) {
  const tema = useTema();
  const link = telefone ? linkWhatsApp(telefone, mensagem) : null;
  if (!link) return null;

  const abrir = () => void Linking.openURL(link);

  if (variante === "icone") {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={rotuloAcessivel ?? titulo}
        hitSlop={8}
        onPress={abrir}
        style={({ pressed }) => [
          {
            width: 40,
            height: 40,
            borderRadius: tema.raios.pilula,
            backgroundColor: VERDE_WHATSAPP,
            alignItems: "center",
            justifyContent: "center",
          },
          pressed && { opacity: 0.75 },
          style,
        ]}
      >
        <Ionicons name="logo-whatsapp" size={22} color="#FFFFFF" />
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotuloAcessivel ?? titulo}
      onPress={abrir}
      style={({ pressed }) => [
        {
          minHeight: 52,
          borderRadius: tema.raios.md,
          borderWidth: 1.5,
          borderColor: VERDE_WHATSAPP,
          backgroundColor: tema.cores.superficie,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: tema.espacos.sm,
          paddingHorizontal: tema.espacos.xl,
        },
        pressed && { opacity: 0.75 },
        style,
      ]}
    >
      <Ionicons name="logo-whatsapp" size={22} color={VERDE_WHATSAPP} />
      <Text style={[tema.tipografia.destaque, { color: tema.cores.texto }]}>{titulo}</Text>
    </Pressable>
  );
}
