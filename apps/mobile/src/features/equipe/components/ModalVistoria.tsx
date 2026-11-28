import Ionicons from "@expo/vector-icons/Ionicons";
import { Modal, Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Botao, Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";
import {
  ANGULOS_DA_VISTORIA,
  marcarFotoTirada,
  ROTULOS_MOMENTO,
  useFotosTiradas,
  type MomentoDaVistoria,
} from "../vistoria-simulada";

/**
 * Vistoria simulada: um ângulo por linha; tocar marca "Foto tirada". Não abre
 * a câmera nem guarda foto (a vistoria de verdade vem depois).
 */
export function ModalVistoria({
  visivel,
  atendimentoId,
  momento,
  descricaoDoCarro,
  aoFechar,
}: {
  visivel: boolean;
  atendimentoId: string;
  momento: MomentoDaVistoria;
  descricaoDoCarro: string;
  aoFechar: () => void;
}) {
  const tema = useTema();
  const tiradas = useFotosTiradas(atendimentoId, momento);

  return (
    <Modal visible={visivel} animationType="slide" presentationStyle="pageSheet" onRequestClose={aoFechar}>
      <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: tema.cores.fundo }}>
        <ScrollView contentContainerStyle={{ padding: tema.espacos.lg, gap: tema.espacos.md }}>
          <View style={{ gap: 2 }}>
            <Texto variante="titulo">{ROTULOS_MOMENTO[momento]}</Texto>
            <Texto cor="textoSuave">{descricaoDoCarro}</Texto>
          </View>
          <View
            style={{
              flexDirection: "row",
              gap: tema.espacos.sm,
              padding: tema.espacos.md,
              borderRadius: tema.raios.md,
              backgroundColor: tema.cores.primariaSuave,
            }}
          >
            <Ionicons name="information-circle" size={20} color={tema.cores.primaria} />
            <Texto variante="legenda" style={{ flex: 1 }}>
              Simulação: a câmera entra depois. Toque em cada ângulo para marcar a foto como tirada.
            </Texto>
          </View>

          {ANGULOS_DA_VISTORIA.map((angulo) => {
            const tirada = tiradas.includes(angulo);
            return (
              <Pressable
                key={angulo}
                accessibilityRole="button"
                accessibilityState={{ checked: tirada }}
                accessibilityLabel={tirada ? `${angulo}: foto tirada` : `Tirar foto: ${angulo}`}
                onPress={() => marcarFotoTirada(atendimentoId, momento, angulo)}
                style={({ pressed }) => [
                  {
                    flexDirection: "row",
                    alignItems: "center",
                    gap: tema.espacos.md,
                    padding: tema.espacos.lg,
                    borderRadius: tema.raios.lg,
                    borderWidth: 1.5,
                    borderColor: tirada ? tema.cores.sucesso : tema.cores.borda,
                    backgroundColor: tema.cores.superficie,
                  },
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Ionicons
                  name={tirada ? "checkmark-circle" : "camera-outline"}
                  size={26}
                  color={tirada ? tema.cores.sucesso : tema.cores.primaria}
                />
                <Texto variante="destaque" style={{ flex: 1 }}>
                  {angulo}
                </Texto>
                <Texto variante="legenda" cor={tirada ? "sucesso" : "primaria"} style={{ fontWeight: "600" }}>
                  {tirada ? "Foto tirada" : "Tirar foto"}
                </Texto>
              </Pressable>
            );
          })}

          <Texto variante="legenda" cor="textoSuave" centralizado>
            {tiradas.length} de {ANGULOS_DA_VISTORIA.length} fotos
          </Texto>
          <Botao titulo="Concluir vistoria" onPress={aoFechar} />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
