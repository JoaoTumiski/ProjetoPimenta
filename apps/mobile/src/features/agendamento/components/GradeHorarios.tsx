import { formatarHora, type HorarioDisponivel } from "@pimenta/shared";
import { Pressable, View } from "react-native";
import { Texto } from "../../../components";
import { useTema } from "../../lava-car/tema";

/** Horários do dia em grade de 3 colunas; os lotados ficam apagados. */
export function GradeHorarios({
  horarios,
  valor,
  aoMudar,
}: {
  horarios: HorarioDisponivel[];
  valor: string | null;
  aoMudar: (inicio: string) => void;
}) {
  const tema = useTema();

  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: tema.espacos.sm }}>
      {horarios.map((horario) => {
        const selecionado = horario.inicio === valor;
        const lotado = horario.vagas === 0;
        return (
          <Pressable
            key={horario.inicio}
            accessibilityRole="radio"
            accessibilityState={{ checked: selecionado, disabled: lotado }}
            disabled={lotado}
            onPress={() => aoMudar(horario.inicio)}
            style={{
              width: "31.5%",
              paddingVertical: tema.espacos.md,
              alignItems: "center",
              borderRadius: tema.raios.md,
              borderWidth: 1.5,
              borderColor: selecionado ? tema.cores.primaria : tema.cores.borda,
              backgroundColor: selecionado ? tema.cores.primaria : tema.cores.superficie,
              opacity: lotado ? 0.45 : 1,
            }}
          >
            <Texto variante="destaque" cor={selecionado ? "sobrePrimaria" : "texto"}>
              {formatarHora(horario.inicio)}
            </Texto>
            <Texto variante="legenda" cor={selecionado ? "sobrePrimaria" : "textoSuave"}>
              {lotado ? "Lotado" : horario.vagas === 1 ? "1 vaga" : `${horario.vagas} vagas`}
            </Texto>
          </Pressable>
        );
      })}
    </View>
  );
}
