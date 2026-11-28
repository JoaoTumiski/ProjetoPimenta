import { formatarDia } from "@pimenta/shared";
import { Pressable, ScrollView } from "react-native";
import { Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";

/** Fileira de dias que rola para o lado ("Hoje", "Amanhã", "qua, 2 de dez"...). */
export function EscolhaDia({
  dias,
  valor,
  aoMudar,
}: {
  /** Datas AAAA-MM-DD. */
  dias: string[];
  valor: string | null;
  aoMudar: (dia: string) => void;
}) {
  const tema = useTema();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      // Encosta nas bordas da tela, mas o primeiro dia fica alinhado com o resto do conteúdo.
      style={{ marginHorizontal: -tema.espacos.lg, flexGrow: 0 }}
      contentContainerStyle={{ gap: tema.espacos.sm, paddingHorizontal: tema.espacos.lg }}
    >
      {dias.map((dia) => {
        const selecionado = dia === valor;
        const [semana, resto] = rotulo(dia);
        return (
          <Pressable
            key={dia}
            accessibilityRole="radio"
            accessibilityState={{ checked: selecionado }}
            accessibilityLabel={resto ? `${semana}, ${resto}` : semana}
            onPress={() => aoMudar(dia)}
            style={{
              minWidth: 76,
              paddingVertical: tema.espacos.md,
              paddingHorizontal: tema.espacos.md,
              alignItems: "center",
              borderRadius: tema.raios.md,
              borderWidth: 1.5,
              borderColor: selecionado ? tema.cores.primaria : tema.cores.borda,
              backgroundColor: selecionado ? tema.cores.primaria : tema.cores.superficie,
            }}
          >
            <Texto variante="destaque" cor={selecionado ? "sobrePrimaria" : "texto"}>
              {semana}
            </Texto>
            {resto ? (
              <Texto variante="legenda" cor={selecionado ? "sobrePrimaria" : "textoSuave"}>
                {resto}
              </Texto>
            ) : null}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/** "Hoje" / "Amanhã" sozinhos; outros dias viram ["qua", "2 de dez"]. */
function rotulo(dia: string): [string, string | null] {
  const [ano, mes, d] = dia.split("-").map(Number) as [number, number, number];
  const texto = formatarDia(new Date(ano, mes - 1, d, 12).toISOString());
  const [semana, resto] = texto.split(", ");
  return [semana ?? texto, resto ?? null];
}
