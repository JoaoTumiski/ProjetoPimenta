import { PORTES, ROTULOS_PORTE, type Porte } from "@pimenta/shared";
import { Pressable, View } from "react-native";
import { Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";

const EXEMPLOS: Record<Porte, string> = {
  pequeno: "Hatch, sedã compacto",
  medio: "Sedã, SUV compacto",
  grande: "SUV, picape, van",
};

/** Seleção do porte do carro, que define o preço dos serviços (ADR-0026). */
export function EscolhaPorte({
  valor,
  aoMudar,
  erro,
}: {
  valor: Porte | null;
  aoMudar: (porte: Porte) => void;
  erro?: string | null;
}) {
  const tema = useTema();

  return (
    <View style={{ gap: tema.espacos.xs }}>
      <Texto variante="legenda" cor="textoSuave" style={{ fontWeight: "600" }}>
        Porte
      </Texto>
      <View accessibilityRole="radiogroup" style={{ flexDirection: "row", gap: tema.espacos.sm }}>
        {PORTES.map((porte) => {
          const selecionado = porte === valor;
          return (
            <Pressable
              key={porte}
              accessibilityRole="radio"
              accessibilityState={{ selected: selecionado }}
              onPress={() => aoMudar(porte)}
              style={{
                flex: 1,
                padding: tema.espacos.md,
                gap: 2,
                borderRadius: tema.raios.md,
                borderWidth: 1.5,
                borderColor: selecionado ? tema.cores.primaria : erro ? tema.cores.erro : tema.cores.borda,
                backgroundColor: selecionado ? tema.cores.primariaSuave : tema.cores.superficie,
              }}
            >
              <Texto variante="destaque" cor={selecionado ? "primaria" : "texto"}>
                {ROTULOS_PORTE[porte]}
              </Texto>
              <Texto variante="legenda" cor="textoSuave">
                {EXEMPLOS[porte]}
              </Texto>
            </Pressable>
          );
        })}
      </View>
      {erro ? (
        <Texto variante="legenda" cor="erro">
          {erro}
        </Texto>
      ) : null}
    </View>
  );
}
