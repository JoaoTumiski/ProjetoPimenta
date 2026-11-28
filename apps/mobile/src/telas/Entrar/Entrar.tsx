import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { Botao, CampoTexto, Tela, Texto } from "../../components";
import { useBuscarLavaCar } from "../../features/lava-car/hooks/useBuscarLavaCar";
import { useTema } from "../../features/lava-car/tema";
import { mensagemDeErro } from "../../services";

/**
 * Primeira tela: o cliente informa o código do lava-car (ADR-0021).
 * Pelo link ou QR (pimenta://entrar?codigo=BRILHO) o código já vem preenchido
 * e a busca começa sozinha.
 */
export function Entrar() {
  const tema = useTema();
  const { codigo: codigoDoLink } = useLocalSearchParams<{ codigo?: string }>();
  const [codigo, setCodigo] = useState(codigoDoLink ?? "");
  const buscar = useBuscarLavaCar();

  useEffect(() => {
    // Só quando a tela abre por um link com código.
    if (codigoDoLink) buscar.mutate(codigoDoLink);
  }, [codigoDoLink]);

  const continuar = () => {
    if (codigo.trim()) buscar.mutate(codigo);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Tela rolavel={false} style={{ justifyContent: "center" }}>
        <View style={{ gap: tema.espacos.sm }}>
          <Texto variante="titulo">Qual é o seu lava-car?</Texto>
          <Texto cor="textoSuave">
            Digite o código que o seu lava-car te passou, ou abra o link ou QR code dele.
          </Texto>
        </View>

        <CampoTexto
          rotulo="Código do lava-car"
          placeholder="Ex.: BRILHO"
          value={codigo}
          onChangeText={(texto) => {
            setCodigo(texto.toUpperCase());
            buscar.reset();
          }}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={8}
          returnKeyType="go"
          onSubmitEditing={continuar}
          erro={mensagemDeErro(buscar.error)}
        />

        <Botao titulo="Continuar" onPress={continuar} carregando={buscar.isPending} desabilitado={!codigo.trim()} />

        <Texto variante="legenda" cor="textoSuave" centralizado>
          Protótipo: use BRILHO (Foz do Iguaçu) ou ESPUMA (Cascavel)
        </Texto>
      </Tela>
    </KeyboardAvoidingView>
  );
}
