import { ehEtapaFinal, progresso, ROTULOS_ETAPA } from "@pimenta/shared";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { Botao, Cartao, Tela, Texto } from "../../components";
import { useCarros } from "../../features/carros/hooks/useCarros";
import { useTema } from "../../features/lava-car/tema";
import { BarraProgresso } from "../../features/linha-do-tempo/components/BarraProgresso";
import { LinhaDoTempoVertical } from "../../features/linha-do-tempo/components/LinhaDoTempoVertical";
import { useAtendimento } from "../../features/linha-do-tempo/hooks/useAtendimento";
import { ferramentasDoPrototipo, mensagemDeErro } from "../../services";

/** Acompanhamento completo do atendimento (linha do tempo estilo iFood, ADR-0017). */
export function Atendimento() {
  const tema = useTema();
  const { id } = useLocalSearchParams<{ id: string }>();
  const atendimento = useAtendimento(id ?? null);
  const carros = useCarros();

  if (atendimento.isPending) {
    return (
      <Tela bordas={["bottom"]}>
        <ActivityIndicator color={tema.cores.primaria} style={{ marginTop: tema.espacos.xxl }} />
      </Tela>
    );
  }
  if (atendimento.isError) {
    return (
      <Tela bordas={["bottom"]}>
        <Texto cor="textoSuave">{mensagemDeErro(atendimento.error)}</Texto>
      </Tela>
    );
  }

  const dados = atendimento.data;
  const carro = carros.data?.find((c) => c.id === dados.carroId);
  const terminou = ehEtapaFinal(dados.tipoAtendimento, dados.etapaAtual);
  const prototipo = ferramentasDoPrototipo;

  return (
    <Tela bordas={["bottom"]} aoAtualizar={() => atendimento.refetch()}>
      <Cartao style={{ gap: tema.espacos.sm }}>
        <Texto variante="titulo">{ROTULOS_ETAPA[dados.etapaAtual]}</Texto>
        {carro ? (
          <Texto cor="textoSuave">
            {carro.marca} {carro.modelo} · {carro.cor} · {carro.placa}
          </Texto>
        ) : null}
        <View style={{ marginTop: tema.espacos.xs }}>
          <BarraProgresso valor={progresso(dados.tipoAtendimento, dados.etapaAtual)} altura={10} />
        </View>
        {dados.motorista && !terminou ? (
          <Texto variante="legenda" cor="textoSuave">
            Motorista: {dados.motorista.nome}
          </Texto>
        ) : null}
        {!terminou ? (
          <Texto variante="legenda" cor="textoSuave">
            Esta tela se atualiza sozinha.
          </Texto>
        ) : null}
      </Cartao>

      <Cartao>
        <LinhaDoTempoVertical atendimento={dados} />
      </Cartao>

      {prototipo ? (
        <Botao
          titulo="Recomeçar demonstração"
          variante="texto"
          onPress={() => {
            prototipo.reiniciarLinhaDoTempo();
            void atendimento.refetch();
          }}
        />
      ) : null}
    </Tela>
  );
}
