import {
  formatarDiaEHora,
  formatarEndereco,
  nomeDoCarro,
  type AvisoDoCarro,
  type Carro,
  type Orcamento,
  type TipoAtendimento,
} from "@pimenta/shared";
import { View } from "react-native";
import { Cartao, Texto } from "../../../components";
import { CamposObservacao } from "../../../features/agendamento/components/CamposObservacao";
import { InfoAgendamento } from "../../../features/agendamento/components/InfoAgendamento";
import { ResumoValores } from "../../../features/agendamento/components/ResumoValores";
import type { CamposEndereco } from "../../../features/agendamento/rascunho";
import { useTema } from "../../../features/lava-car/tema";

/** Tudo o que o cliente escolheu, com o valor de cada item e o total. */
export function PassoResumo({
  carro,
  inicio,
  tipo,
  endereco,
  orcamento,
  avisos,
  aoAlternarAviso,
  observacoes,
  aoMudarObservacoes,
  erro,
}: {
  carro: Carro;
  inicio: string;
  tipo: TipoAtendimento;
  endereco: CamposEndereco;
  orcamento: Orcamento;
  avisos: AvisoDoCarro[];
  aoAlternarAviso: (aviso: AvisoDoCarro) => void;
  observacoes: string;
  aoMudarObservacoes: (texto: string) => void;
  erro: string | null;
}) {
  const tema = useTema();

  return (
    <View style={{ gap: tema.espacos.md }}>
      <Cartao style={{ gap: tema.espacos.md }}>
        <InfoAgendamento rotulo="Quando" valor={formatarDiaEHora(inicio)} />
        <InfoAgendamento rotulo="Carro" valor={`${nomeDoCarro(carro)} · ${carro.placa}`} />
        <InfoAgendamento
          rotulo={tipo === "com_busca" ? "Buscamos em" : "Atendimento"}
          valor={tipo === "com_busca" ? formatarEndereco(endereco) : "Você leva o carro até o lava-car"}
        />
      </Cartao>

      <CamposObservacao
        avisos={avisos}
        aoAlternarAviso={aoAlternarAviso}
        observacoes={observacoes}
        aoMudarObservacoes={aoMudarObservacoes}
      />

      <ResumoValores
        itens={orcamento.itens}
        taxaBuscaCentavos={orcamento.taxaBuscaCentavos}
        totalCentavos={orcamento.totalCentavos}
      />

      <Texto variante="legenda" cor="textoSuave" centralizado>
        O lava-car confirma o pedido e você acompanha por aqui. O pagamento é feito na hora, direto ao
        lava-car (Pix, cartão ou dinheiro).
      </Texto>
      {erro ? <Texto cor="erro">{erro}</Texto> : null}
    </View>
  );
}
