import { formatarCentavos, precoParaPorte, ROTULOS_PORTE, type Porte, type Servico } from "@pimenta/shared";
import { View } from "react-native";
import { Opcao, Texto } from "../../../components";
import { useTema } from "../../../features/lava-car/tema";

/** Catálogo do lava-car com o preço para o porte do carro escolhido. */
export function PassoServicos({
  servicos,
  porte,
  servicoIds,
  aoAlternar,
  erro,
}: {
  servicos: Servico[];
  porte: Porte;
  servicoIds: string[];
  aoAlternar: (id: string) => void;
  erro?: string;
}) {
  const tema = useTema();

  return (
    <View style={{ gap: tema.espacos.md }}>
      <Texto variante="legenda" cor="textoSuave">
        Preços para carro de porte {ROTULOS_PORTE[porte].toLowerCase()}. Escolha quantos quiser.
      </Texto>
      {servicos.map((servico) => {
        const preco = precoParaPorte(servico, porte);
        return (
          <Opcao
            key={servico.id}
            tipo="multipla"
            selecionada={servicoIds.includes(servico.id)}
            desabilitada={preco === null}
            onPress={() => aoAlternar(servico.id)}
          >
            <View style={{ flexDirection: "row", justifyContent: "space-between", gap: tema.espacos.sm }}>
              <Texto variante="destaque" style={{ flexShrink: 1 }}>
                {servico.nome}
              </Texto>
              <Texto variante="destaque" cor="primaria">
                {preco === null ? "" : formatarCentavos(preco)}
              </Texto>
            </View>
            <Texto variante="legenda" cor="textoSuave">
              {preco === null ? `Não disponível para porte ${ROTULOS_PORTE[porte].toLowerCase()}.` : servico.descricao}
            </Texto>
          </Opcao>
        );
      })}
      {erro ? <Texto cor="erro">{erro}</Texto> : null}
    </View>
  );
}
