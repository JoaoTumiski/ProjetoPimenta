import { formatarCentavos, type ItemDoAgendamento } from "@pimenta/shared";
import { View } from "react-native";
import { Cartao, Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";

/** Serviços com preço, taxa de busca (se houver) e o total, como num recibo. */
export function ResumoValores({
  itens,
  taxaBuscaCentavos,
  totalCentavos,
}: {
  itens: ItemDoAgendamento[];
  taxaBuscaCentavos: number | null;
  totalCentavos: number;
}) {
  const tema = useTema();

  return (
    <Cartao style={{ gap: tema.espacos.sm }}>
      {itens.map((item) => (
        <Linha key={item.servicoId} rotulo={item.nome} valor={formatarCentavos(item.precoCentavos)} />
      ))}
      {taxaBuscaCentavos !== null ? (
        <Linha rotulo="Busca e entrega" valor={formatarCentavos(taxaBuscaCentavos)} />
      ) : null}
      <View style={{ height: 1, backgroundColor: tema.cores.borda, marginVertical: tema.espacos.xs }} />
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Texto variante="subtitulo">Total</Texto>
        <Texto variante="subtitulo" cor="primaria">
          {formatarCentavos(totalCentavos)}
        </Texto>
      </View>
    </Cartao>
  );
}

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  const tema = useTema();
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", gap: tema.espacos.sm }}>
      <Texto style={{ flexShrink: 1 }}>{rotulo}</Texto>
      <Texto>{valor}</Texto>
    </View>
  );
}
