import Ionicons from "@expo/vector-icons/Ionicons";
import { AVISOS_DO_CARRO, OBSERVACOES_MAX, ROTULOS_AVISO, type AvisoDoCarro } from "@pimenta/shared";
import { Pressable, View } from "react-native";
import { CampoTexto, Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";

/**
 * O que a equipe precisa saber antes de mexer no carro: avisos prontos para
 * tocar (ex.: corta-corrente) e um texto livre. Tudo opcional.
 */
export function CamposObservacao({
  avisos,
  aoAlternarAviso,
  observacoes,
  aoMudarObservacoes,
}: {
  avisos: AvisoDoCarro[];
  aoAlternarAviso: (aviso: AvisoDoCarro) => void;
  observacoes: string;
  aoMudarObservacoes: (texto: string) => void;
}) {
  const tema = useTema();

  return (
    <View style={{ gap: tema.espacos.md }}>
      <View style={{ gap: 2 }}>
        <Texto variante="subtitulo">Algum aviso para o lava-car?</Texto>
        <Texto variante="legenda" cor="textoSuave">
          Opcional. Ajuda a equipe, principalmente quem vai dirigir o seu carro.
        </Texto>
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: tema.espacos.sm }}>
        {AVISOS_DO_CARRO.map((aviso) => {
          const marcado = avisos.includes(aviso);
          return (
            <Pressable
              key={aviso}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: marcado }}
              onPress={() => aoAlternarAviso(aviso)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: tema.espacos.xs,
                paddingVertical: tema.espacos.sm,
                paddingHorizontal: tema.espacos.md,
                borderRadius: tema.raios.pilula,
                borderWidth: 1.5,
                borderColor: marcado ? tema.cores.primaria : tema.cores.borda,
                backgroundColor: marcado ? tema.cores.primariaSuave : tema.cores.superficie,
              }}
            >
              {marcado ? <Ionicons name="checkmark" size={16} color={tema.cores.primaria} /> : null}
              <Texto variante="legenda" cor={marcado ? "primaria" : "texto"} style={{ fontWeight: "600" }}>
                {ROTULOS_AVISO[aviso]}
              </Texto>
            </Pressable>
          );
        })}
      </View>
      <CampoTexto
        rotulo="Observações (opcional)"
        value={observacoes}
        onChangeText={aoMudarObservacoes}
        multiline
        maxLength={OBSERVACOES_MAX}
        style={{ minHeight: 96, paddingTop: tema.espacos.md, textAlignVertical: "top" }}
      />
    </View>
  );
}
