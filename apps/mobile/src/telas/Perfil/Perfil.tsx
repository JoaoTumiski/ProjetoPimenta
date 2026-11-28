import Ionicons from "@expo/vector-icons/Ionicons";
import { Alert, Linking, View } from "react-native";
import { Botao, Cartao, Tela, Texto } from "../../components";
import { useSessao } from "../../features/auth/ProvedorSessao";
import { LogoLavaCar } from "../../features/lava-car/components/LogoLavaCar";
import { useTema } from "../../features/lava-car/tema";
import { ferramentasDoPrototipo } from "../../services";

/** Dados do cliente, o lava-car em que ele está e as saídas (trocar de lava-car, sair). */
export function Perfil() {
  const tema = useTema();
  const { sessao, lavaCar, sair, trocarLavaCar } = useSessao();
  if (!sessao || !lavaCar) return null;

  const telefone = lavaCar.telefone;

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
          <Texto variante="destaque">{sessao.cliente.nome}</Texto>
          <Texto variante="legenda" cor="textoSuave">
            {sessao.cliente.email}
          </Texto>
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
          {telefone ? (
            <Botao
              titulo={`Ligar · ${telefone}`}
              variante="secundario"
              onPress={() => void Linking.openURL(`tel:${telefone.replace(/\D/g, "")}`)}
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
