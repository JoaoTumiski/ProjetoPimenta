import Ionicons from "@expo/vector-icons/Ionicons";
import { Alert, View } from "react-native";
import { Botao, BotaoWhatsApp, Cartao, Tela, Texto } from "../../components";
import { useSessao } from "../../features/auth/ProvedorSessao";
import { LogoLavaCar } from "../../features/lava-car/components/LogoLavaCar";
import { useTema } from "../../features/lava-car/tema";
import { ferramentasDoPrototipo } from "../../services";

/** Dados de quem entrou (cliente ou equipe), o lava-car e as saídas (trocar de lava-car, sair). */
export function Perfil() {
  const tema = useTema();
  const { sessao, lavaCar, sair, trocarLavaCar } = useSessao();
  if (!sessao || !lavaCar) return null;

  const ehCliente = sessao.usuario.papel === "cliente";

  const confirmarSaida = () =>
    Alert.alert("Sair da conta?", "Você vai precisar entrar de novo com e-mail e senha.", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", style: "destructive", onPress: sair },
    ]);

  const confirmarTroca = () =>
    Alert.alert("Trocar de lava-car?", "Você sai da conta e escolhe outro lava-car pelo código.", [
      { text: "Cancelar", style: "cancel" },
      { text: "Trocar", onPress: trocarLavaCar },
    ]);

  return (
    <Tela bordas={["top"]}>
      <Texto variante="titulo">Perfil</Texto>

      <Cartao style={{ flexDirection: "row", alignItems: "center", gap: tema.espacos.md }}>
        <View
          style={{
            width: 52,
            height: 52,
            borderRadius: tema.raios.pilula,
            backgroundColor: tema.cores.primariaSuave,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="person" size={26} color={tema.cores.primaria} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Texto variante="destaque">{sessao.usuario.nome}</Texto>
          <Texto variante="legenda" cor="textoSuave">
            {sessao.usuario.email}
          </Texto>
          {sessao.usuario.papel === "equipe" ? (
            <Texto variante="legenda" cor="primaria" style={{ fontWeight: "600" }}>
              Equipe do lava-car
            </Texto>
          ) : null}
        </View>
      </Cartao>

      <View style={{ gap: tema.espacos.md }}>
        <Texto variante="subtitulo">Seu lava-car</Texto>
        <Cartao style={{ gap: tema.espacos.md }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: tema.espacos.md }}>
            <LogoLavaCar nome={lavaCar.nome} tamanho={52} />
            <View style={{ flex: 1, gap: 2 }}>
              <Texto variante="destaque">{lavaCar.nome}</Texto>
              <Texto variante="legenda" cor="textoSuave">
                {lavaCar.cidade} · código {lavaCar.codigo}
              </Texto>
            </View>
          </View>
          {ehCliente ? (
            <BotaoWhatsApp
              telefone={lavaCar.telefone}
              mensagem={`Olá! Sou cliente do ${lavaCar.nome} pelo app.`}
            />
          ) : null}
        </Cartao>
      </View>

      <View style={{ gap: tema.espacos.sm }}>
        <Botao titulo="Trocar de lava-car" variante="secundario" onPress={confirmarTroca} />
        <Botao titulo="Sair da conta" variante="texto" onPress={confirmarSaida} />
      </View>

      {ferramentasDoPrototipo ? (
        <Texto variante="legenda" cor="textoSuave" centralizado>
          Protótipo com dados fictícios. Fechar o app volta tudo ao início.
        </Texto>
      ) : null}
    </Tela>
  );
}
