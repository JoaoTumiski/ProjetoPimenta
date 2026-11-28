import Ionicons from "@expo/vector-icons/Ionicons";
import {
  formatarCentavos,
  formatarDiaEHora,
  formatarEndereco,
  nomeDoCarro,
  primeiroNome,
  ROTULOS_PORTE,
  type ItemDaAgenda,
} from "@pimenta/shared";
import type { ReactNode } from "react";
import { View } from "react-native";
import { BotaoWhatsApp, Cartao, Texto } from "../../../components";
import { useSessao } from "../../auth/ProvedorSessao";
import { useTema } from "../../lava-car/tema";

/**
 * Um pedido como a equipe vê: quem, quando, qual carro, o que fazer, onde e
 * quanto. `acoes` recebe os botões (confirmar e recusar, iniciar...).
 */
export function CartaoPedido({ item, acoes }: { item: ItemDaAgenda; acoes?: ReactNode }) {
  const tema = useTema();
  const { lavaCar } = useSessao();
  const { agendamento, cliente, carro } = item;
  const quando = formatarDiaEHora(agendamento.inicio);

  return (
    <Cartao style={{ gap: tema.espacos.sm }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Texto variante="destaque">{quando}</Texto>
          <Texto>{cliente.nome}</Texto>
        </View>
        <BotaoWhatsApp
          variante="icone"
          telefone={cliente.telefone}
          rotuloAcessivel={`Chamar ${cliente.nome} no WhatsApp`}
          mensagem={`Olá, ${primeiroNome(cliente)}! Aqui é do ${lavaCar?.nome ?? "lava-car"}, sobre o seu pedido de ${quando}.`}
        />
      </View>

      <Linha icone="car-sport-outline">
        {nomeDoCarro(carro)} · {carro.placa} · {ROTULOS_PORTE[carro.porte]}
      </Linha>
      <Linha icone="sparkles-outline">{agendamento.servicos.map((s) => s.nome).join(" + ")}</Linha>
      <Linha icone={agendamento.endereco ? "location-outline" : "storefront-outline"}>
        {agendamento.endereco ? `Buscar em ${formatarEndereco(agendamento.endereco)}` : "O cliente leva o carro"}
      </Linha>

      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" }}>
        <Texto variante="legenda" cor="textoSuave">
          {agendamento.taxaBuscaCentavos !== null ? "Total com busca, pago na hora" : "Total, pago na hora"}
        </Texto>
        <Texto variante="subtitulo" cor="primaria">
          {formatarCentavos(agendamento.totalCentavos)}
        </Texto>
      </View>

      {acoes}
    </Cartao>
  );
}

function Linha({ icone, children }: { icone: keyof typeof Ionicons.glyphMap; children: ReactNode }) {
  const tema = useTema();
  return (
    <View style={{ flexDirection: "row", gap: tema.espacos.sm, alignItems: "flex-start" }}>
      <Ionicons name={icone} size={16} color={tema.cores.textoSuave} style={{ marginTop: 2 }} />
      <Texto variante="legenda" style={{ flex: 1 }}>
        {children}
      </Texto>
    </View>
  );
}
