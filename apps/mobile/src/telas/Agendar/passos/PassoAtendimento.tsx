import Ionicons from "@expo/vector-icons/Ionicons";
import { formatarCentavos, type TipoAtendimento } from "@pimenta/shared";
import { useState } from "react";
import { View } from "react-native";
import { Botao, Opcao, Texto } from "../../../components";
import { CamposEndereco } from "../../../features/agendamento/components/CamposEndereco";
import { useLocalizacaoAtual } from "../../../features/agendamento/hooks/useLocalizacaoAtual";
import { mesmaCidade } from "../../../features/agendamento/localizacao";
import type { CamposEndereco as Campos, ErrosDoPasso } from "../../../features/agendamento/rascunho";
import { useTema } from "../../../features/lava-car/tema";
import { mensagemDeErro } from "../../../services";

/** Levar o carro ou pedir busca e entrega (taxa fixa do lava-car, ADR-0028). */
export function PassoAtendimento({
  tipo,
  aoMudarTipo,
  endereco,
  aoMudarEndereco,
  taxaBuscaCentavos,
  cidade,
  erros,
}: {
  tipo: TipoAtendimento | null;
  aoMudarTipo: (tipo: TipoAtendimento) => void;
  endereco: Campos;
  aoMudarEndereco: (endereco: Campos) => void;
  /** null = o lava-car não faz busca. */
  taxaBuscaCentavos: number | null;
  /** Cidade do lava-car: a busca só acontece nela. */
  cidade: string;
  erros: ErrosDoPasso;
}) {
  const tema = useTema();
  const localizacaoAtual = useLocalizacaoAtual();
  const [foraDaCidade, setForaDaCidade] = useState<string | null>(null);

  const usarMinhaLocalizacao = () => {
    setForaDaCidade(null);
    localizacaoAtual.mutate(undefined, {
      onSuccess: ({ localizacao, cidade: cidadeDoGps, ...campos }) => {
        if (cidadeDoGps && !mesmaCidade(cidadeDoGps, cidade)) {
          setForaDaCidade(`Sua localização é em ${cidadeDoGps}. O lava-car fica em ${cidade}.`);
          return;
        }
        aoMudarEndereco({ ...endereco, ...campos, localizacao });
      },
    });
  };

  return (
    <View style={{ gap: tema.espacos.md }}>
      <Opcao selecionada={tipo === "sem_busca"} onPress={() => aoMudarTipo("sem_busca")}>
        <Texto variante="destaque">Eu levo o carro</Texto>
        <Texto variante="legenda" cor="textoSuave">
          Você leva até o lava-car no horário marcado.
        </Texto>
      </Opcao>
      {taxaBuscaCentavos !== null ? (
        <Opcao selecionada={tipo === "com_busca"} onPress={() => aoMudarTipo("com_busca")}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Texto variante="destaque">Buscar e entregar</Texto>
            <Texto variante="destaque" cor="primaria">
              + {formatarCentavos(taxaBuscaCentavos)}
            </Texto>
          </View>
          <Texto variante="legenda" cor="textoSuave">
            Um motorista do lava-car busca o carro no seu endereço e devolve quando ficar pronto.
          </Texto>
        </Opcao>
      ) : (
        <Texto variante="legenda" cor="textoSuave">
          Este lava-car não faz busca e entrega.
        </Texto>
      )}
      {erros.tipo ? <Texto cor="erro">{erros.tipo}</Texto> : null}

      {tipo === "com_busca" ? (
        <View style={{ gap: tema.espacos.md, marginTop: tema.espacos.sm }}>
          <View style={{ gap: 2 }}>
            <Texto variante="subtitulo">Onde buscamos?</Texto>
            <Texto variante="legenda" cor="textoSuave">
              Atendemos endereços em {cidade}.
            </Texto>
          </View>
          <Botao
            titulo="Usar minha localização"
            variante="secundario"
            carregando={localizacaoAtual.isPending}
            onPress={usarMinhaLocalizacao}
          />
          {localizacaoAtual.error ? <Texto cor="erro">{mensagemDeErro(localizacaoAtual.error)}</Texto> : null}
          {foraDaCidade ? <Texto cor="erro">{foraDaCidade}</Texto> : null}
          {endereco.localizacao ? (
            <View style={{ flexDirection: "row", alignItems: "center", gap: tema.espacos.xs }}>
              <Ionicons name="location" size={16} color={tema.cores.sucesso} />
              <Texto variante="legenda" cor="sucesso" style={{ flexShrink: 1 }}>
                Preenchido pela sua localização. Confira a rua e o número.
              </Texto>
            </View>
          ) : null}
          <CamposEndereco valor={endereco} aoMudar={aoMudarEndereco} erros={erros} />
        </View>
      ) : null}
    </View>
  );
}
