import Ionicons from "@expo/vector-icons/Ionicons";
import { FLUXOS, formatarHora, ROTULOS_ETAPA, type Atendimento } from "@pimenta/shared";
import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";

const TAMANHO_MARCADOR = 28;

/**
 * Lista de todas as etapas do fluxo, estilo iFood: as concluídas com horário,
 * a atual em destaque (pulsando) e as próximas apagadas.
 */
export function LinhaDoTempoVertical({ atendimento }: { atendimento: Atendimento }) {
  const tema = useTema();
  const fluxo = FLUXOS[atendimento.tipoAtendimento];
  const horarioPorEtapa = new Map(atendimento.historico.map((r) => [r.etapa, r.em]));
  const indiceAtual = fluxo.indexOf(atendimento.etapaAtual);
  const terminou = indiceAtual === fluxo.length - 1;

  return (
    <View>
      {fluxo.map((etapa, i) => {
        const concluida = i < indiceAtual || (terminou && i === indiceAtual);
        const atual = i === indiceAtual && !terminou;
        const ultima = i === fluxo.length - 1;
        const em = horarioPorEtapa.get(etapa);

        return (
          <View key={etapa} style={{ flexDirection: "row", gap: tema.espacos.md }}>
            <View style={{ alignItems: "center", width: TAMANHO_MARCADOR }}>
              <Marcador concluida={concluida} atual={atual} />
              {!ultima && (
                <View
                  style={{
                    flex: 1,
                    width: 3,
                    minHeight: 24,
                    backgroundColor: i < indiceAtual ? tema.cores.primaria : tema.cores.borda,
                  }}
                />
              )}
            </View>
            <View style={{ flex: 1, paddingBottom: ultima ? 0 : tema.espacos.lg, minHeight: TAMANHO_MARCADOR }}>
              <Texto variante={atual ? "subtitulo" : "corpo"} cor={concluida || atual ? "texto" : "textoSuave"}>
                {ROTULOS_ETAPA[etapa]}
              </Texto>
              {em && (concluida || atual) ? (
                <Texto variante="legenda" cor="textoSuave">
                  {formatarHora(em)}
                </Texto>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Marcador({ concluida, atual }: { concluida: boolean; atual: boolean }) {
  const tema = useTema();
  const pulso = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!atual) return;
    const animacao = Animated.loop(
      Animated.sequence([
        Animated.timing(pulso, { toValue: 1.25, duration: 700, useNativeDriver: true }),
        Animated.timing(pulso, { toValue: 1, duration: 700, useNativeDriver: true }),
      ]),
    );
    animacao.start();
    return () => animacao.stop();
  }, [atual, pulso]);

  const base = {
    width: TAMANHO_MARCADOR,
    height: TAMANHO_MARCADOR,
    borderRadius: TAMANHO_MARCADOR / 2,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  };

  if (concluida) {
    return (
      <View style={[base, { backgroundColor: tema.cores.primaria }]}>
        <Ionicons name="checkmark" size={18} color={tema.cores.sobrePrimaria} />
      </View>
    );
  }
  if (atual) {
    return (
      <Animated.View style={[base, { backgroundColor: tema.cores.primariaSuave, transform: [{ scale: pulso }] }]}>
        <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: tema.cores.primaria }} />
      </Animated.View>
    );
  }
  return <View style={[base, { borderWidth: 2, borderColor: tema.cores.borda, backgroundColor: tema.cores.superficie }]} />;
}
