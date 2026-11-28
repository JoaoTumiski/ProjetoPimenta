import { ROTULOS_STATUS_AGENDAMENTO, type StatusAgendamento } from "@pimenta/shared";
import { View } from "react-native";
import { Texto } from "../../../components";
import { useTema, type Cor } from "../../lava-car/tema";

const COR_DO_STATUS: Record<StatusAgendamento, Cor> = {
  pendente: "alerta",
  confirmado: "sucesso",
  recusado: "erro",
  em_andamento: "primaria",
  concluido: "textoSuave",
  cancelado: "textoSuave",
};

/** Selo com o status do agendamento ("Aguardando confirmação", "Confirmado"...). */
export function SeloStatus({ status }: { status: StatusAgendamento }) {
  const tema = useTema();
  const cor = COR_DO_STATUS[status];
  return (
    <View
      style={{
        alignSelf: "flex-start",
        paddingHorizontal: tema.espacos.sm,
        paddingVertical: 2,
        borderRadius: tema.raios.pilula,
        borderWidth: 1,
        borderColor: tema.cores[cor],
      }}
    >
      <Texto variante="legenda" cor={cor} style={{ fontWeight: "600" }}>
        {ROTULOS_STATUS_AGENDAMENTO[status]}
      </Texto>
    </View>
  );
}
