import { ActivityIndicator, View } from "react-native";
import { Botao, Texto } from "../../../components";
import { EscolhaDia } from "../../../features/agendamento/components/EscolhaDia";
import { GradeHorarios } from "../../../features/agendamento/components/GradeHorarios";
import { useHorarios } from "../../../features/agendamento/hooks/useAgenda";
import { useTema } from "../../../features/lava-car/tema";

export function PassoHorario({
  dias,
  data,
  aoMudarData,
  inicio,
  aoMudarInicio,
  erro,
}: {
  dias: string[];
  data: string | null;
  aoMudarData: (data: string) => void;
  inicio: string | null;
  aoMudarInicio: (inicio: string) => void;
  erro?: string;
}) {
  const tema = useTema();
  const horarios = useHorarios(data);
  const livres = (horarios.data ?? []).filter((h) => h.vagas > 0);

  return (
    <View style={{ gap: tema.espacos.lg }}>
      <EscolhaDia dias={dias} valor={data} aoMudar={aoMudarData} />
      {horarios.isPending ? (
        <ActivityIndicator color={tema.cores.primaria} style={{ marginTop: tema.espacos.lg }} />
      ) : horarios.isError ? (
        <View style={{ gap: tema.espacos.md }}>
          <Texto cor="textoSuave">Não foi possível carregar os horários.</Texto>
          <Botao titulo="Tentar de novo" variante="secundario" onPress={() => void horarios.refetch()} />
        </View>
      ) : livres.length === 0 ? (
        <Texto cor="textoSuave">Sem horários livres neste dia. Escolha outro dia.</Texto>
      ) : (
        <GradeHorarios horarios={horarios.data} valor={inicio} aoMudar={aoMudarInicio} />
      )}
      {erro ? <Texto cor="erro">{erro}</Texto> : null}
    </View>
  );
}
