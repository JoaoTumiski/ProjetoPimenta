import { useRef, useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { Botao, CampoTexto, Tela, Texto, type ReferenciaCampo } from "../../components";
import { useSessao } from "../../features/auth/ProvedorSessao";
import { useEntrar } from "../../features/auth/hooks/useEntrar";
import { LogoLavaCar } from "../../features/lava-car/components/LogoLavaCar";
import { useTema } from "../../features/lava-car/tema";
import { ferramentasDoPrototipo, mensagemDeErro } from "../../services";

/** Login com e-mail e senha (ADR-0019), já com a marca do lava-car escolhido. */
export function Login() {
  const tema = useTema();
  const { lavaCar, trocarLavaCar } = useSessao();
  const entrar = useEntrar();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const campoSenha = useRef<ReferenciaCampo>(null);

  const enviar = () => entrar.mutate({ email, senha });
  /** Atalho do protótipo: entra direto como cliente ou como equipe. */
  const entrarComo = (papel: "cliente" | "equipe") =>
    entrar.mutate({ email: papel === "equipe" ? "equipe@exemplo.com" : "cliente@exemplo.com", senha: "prototipo" });

  if (!lavaCar) return null;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Tela>
        <View style={{ alignItems: "center", gap: tema.espacos.sm, marginTop: tema.espacos.xxl }}>
          <LogoLavaCar nome={lavaCar.nome} />
          <Texto variante="titulo" centralizado>
            {lavaCar.nome}
          </Texto>
          <Texto cor="textoSuave" centralizado>
            Entre para agendar sua lavagem e acompanhar seu carro.
          </Texto>
        </View>

        <CampoTexto
          rotulo="E-mail"
          placeholder="voce@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          onSubmitEditing={() => campoSenha.current?.focus()}
        />
        <CampoTexto
          ref={campoSenha}
          rotulo="Senha"
          placeholder="Sua senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="go"
          onSubmitEditing={enviar}
          erro={mensagemDeErro(entrar.error)}
        />

        <Botao titulo="Entrar" onPress={enviar} carregando={entrar.isPending} />
        <Botao titulo="Não é esse lava-car? Trocar" variante="texto" onPress={trocarLavaCar} />

        {ferramentasDoPrototipo ? (
          <View style={{ gap: tema.espacos.sm, marginTop: tema.espacos.md }}>
            <Texto variante="legenda" cor="textoSuave" centralizado>
              Protótipo: qualquer e-mail e senha entram como cliente; e-mail começando com "equipe" entra como equipe.
            </Texto>
            <View style={{ flexDirection: "row", gap: tema.espacos.sm }}>
              <Botao titulo="Sou cliente" variante="secundario" style={{ flex: 1 }} onPress={() => entrarComo("cliente")} />
              <Botao titulo="Sou da equipe" variante="secundario" style={{ flex: 1 }} onPress={() => entrarComo("equipe")} />
            </View>
          </View>
        ) : null}
      </Tela>
    </KeyboardAvoidingView>
  );
}
