import { MOTIVOS_RECUSA, recusaSchema } from "@pimenta/shared";
import { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Botao, CampoTexto, Opcao, Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";

const OUTRO = "outro";

/** Escolha do motivo da recusa: um dos sugeridos ou um texto livre (ADR-0031). */
export function ModalRecusa({
  visivel,
  nomeDoCliente,
  enviando,
  erro,
  aoRecusar,
  aoFechar,
}: {
  visivel: boolean;
  nomeDoCliente: string;
  enviando: boolean;
  erro: string | null;
  aoRecusar: (motivo: string) => void;
  aoFechar: () => void;
}) {
  const tema = useTema();
  const [escolha, setEscolha] = useState<string>(MOTIVOS_RECUSA[0]);
  const [outro, setOutro] = useState("");
  const [erroDoMotivo, setErroDoMotivo] = useState<string | null>(null);

  const recusar = () => {
    const resultado = recusaSchema.safeParse({ motivo: escolha === OUTRO ? outro : escolha });
    if (!resultado.success) {
      setErroDoMotivo(resultado.error.issues[0]?.message ?? "Escreva o motivo.");
      return;
    }
    setErroDoMotivo(null);
    aoRecusar(resultado.data.motivo);
  };

  return (
    <Modal visible={visivel} animationType="slide" presentationStyle="pageSheet" onRequestClose={aoFechar}>
      <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: tema.cores.fundo }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <ScrollView contentContainerStyle={{ padding: tema.espacos.lg, gap: tema.espacos.md }}>
            <View style={{ gap: 2 }}>
              <Texto variante="titulo">Recusar pedido</Texto>
              <Texto cor="textoSuave">{nomeDoCliente} vai ver o motivo no app.</Texto>
            </View>
            {[...MOTIVOS_RECUSA, OUTRO].map((motivo) => (
              <Opcao key={motivo} selecionada={escolha === motivo} onPress={() => setEscolha(motivo)}>
                <Texto variante="destaque">{motivo === OUTRO ? "Outro motivo" : motivo}</Texto>
              </Opcao>
            ))}
            {escolha === OUTRO ? (
              <CampoTexto
                rotulo="Motivo"
                placeholder="Ex.: Equipamento em manutenção nesse dia"
                value={outro}
                onChangeText={setOutro}
                maxLength={200}
                autoFocus
                erro={erroDoMotivo}
              />
            ) : null}
            {erro ? <Texto cor="erro">{erro}</Texto> : null}
            <Botao titulo="Recusar pedido" onPress={recusar} carregando={enviando} />
            <Botao titulo="Voltar" variante="texto" onPress={aoFechar} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}
