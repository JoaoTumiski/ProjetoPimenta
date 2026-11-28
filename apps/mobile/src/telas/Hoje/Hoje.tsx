import Ionicons from "@expo/vector-icons/Ionicons";
import { formatarDia, paraDataLocal, primeiroNome, type ItemDaAgenda } from "@pimenta/shared";
import { useRouter } from "expo-router";
import type { ReactNode } from "react";
import { ActivityIndicator, View } from "react-native";
import { Botao, Cartao, Tela, Texto } from "../../components";
import { useSessao } from "../../features/auth/ProvedorSessao";
import { CartaoPedido } from "../../features/equipe/components/CartaoPedido";
import { PainelDoAtendimento } from "../../features/equipe/components/PainelDoAtendimento";
import { useAgendaDaEquipe, useIniciarAtendimento } from "../../features/equipe/hooks/useAgendaDaEquipe";
import { useTema } from "../../features/lava-car/tema";
import { mensagemDeErro } from "../../services";

/**
 * O dia da equipe: o que está em andamento (com o botão de avançar etapa), o
 * que ainda vai começar hoje (com o botão de iniciar) e os próximos dias.
 */
export function Hoje() {
  const tema = useTema();
  const router = useRouter();
  const { sessao } = useSessao();
  const agenda = useAgendaDaEquipe();
  const iniciar = useIniciarAtendimento();

  const hoje = paraDataLocal(new Date().toISOString());
  const doDia = (item: ItemDaAgenda) => paraDataLocal(item.agendamento.inicio) === hoje;
  const itens = agenda.data ?? [];
  const emAndamento = itens.filter((item) => item.agendamento.status === "em_andamento");
  const aComecar = itens.filter((item) => item.agendamento.status === "confirmado" && doDia(item));
  const proximosDias = itens.filter(
    (item) => item.agendamento.status === "confirmado" && paraDataLocal(item.agendamento.inicio) > hoje,
  );
  const concluidosHoje = itens.filter((item) => item.agendamento.status === "concluido" && doDia(item)).length;
  const pendentes = itens.filter((item) => item.agendamento.status === "pendente").length;

  return (
    <Tela bordas={["top"]} aoAtualizar={() => agenda.refetch()}>
      <View style={{ gap: 2 }}>
        <Texto variante="titulo">Hoje</Texto>
        <Texto cor="textoSuave">
          {sessao ? `Bom trabalho, ${primeiroNome(sessao.usuario)}!` : ""}
          {concluidosHoje > 0 ? ` ${concluidosHoje} ${concluidosHoje === 1 ? "concluído" : "concluídos"} hoje.` : ""}
        </Texto>
      </View>

      {pendentes > 0 ? (
        <Cartao
          onPress={() => router.navigate("/pedidos")}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: tema.espacos.md,
            borderColor: tema.cores.alerta,
          }}
        >
          <Ionicons name="file-tray-full" size={22} color={tema.cores.alerta} />
          <Texto variante="destaque" style={{ flex: 1 }}>
            {pendentes} {pendentes === 1 ? "pedido esperando" : "pedidos esperando"} resposta
          </Texto>
          <Ionicons name="chevron-forward" size={20} color={tema.cores.textoSuave} />
        </Cartao>
      ) : null}

      {agenda.isPending ? (
        <ActivityIndicator color={tema.cores.primaria} style={{ marginTop: tema.espacos.xxl }} />
      ) : agenda.isError ? (
        <View style={{ gap: tema.espacos.md }}>
          <Texto cor="textoSuave">{mensagemDeErro(agenda.error)}</Texto>
          <Botao titulo="Tentar de novo" variante="secundario" onPress={() => void agenda.refetch()} />
        </View>
      ) : (
        <>
          <Secao titulo="Em andamento" vazio="Nenhum carro em atendimento agora." quantidade={emAndamento.length}>
            {emAndamento.map((item) => (
              <CartaoPedido
                key={item.agendamento.id}
                item={item}
                acoes={
                  item.agendamento.atendimentoId ? (
                    <PainelDoAtendimento
                      atendimentoId={item.agendamento.atendimentoId}
                      descricaoDoCarro={`${item.carro.marca} ${item.carro.modelo} · ${item.carro.placa}`}
                    />
                  ) : null
                }
              />
            ))}
          </Secao>

          <Secao titulo="Para começar hoje" vazio="Nada mais marcado para hoje." quantidade={aComecar.length}>
            {iniciar.error ? <Texto cor="erro">{mensagemDeErro(iniciar.error)}</Texto> : null}
            {aComecar.map((item) => (
              <CartaoPedido
                key={item.agendamento.id}
                item={item}
                acoes={
                  <Botao
                    titulo={item.agendamento.endereco ? "Iniciar: sair para buscar" : "Iniciar: carro chegou"}
                    carregando={iniciar.isPending && iniciar.variables === item.agendamento.id}
                    onPress={() => iniciar.mutate(item.agendamento.id)}
                    style={{ marginTop: tema.espacos.xs }}
                  />
                }
              />
            ))}
          </Secao>

          {proximosDias.length > 0 ? (
            <Secao titulo="Próximos dias" quantidade={proximosDias.length}>
              {proximosDias.map((item) => (
                <Cartao key={item.agendamento.id} style={{ gap: 2 }}>
                  <Texto variante="destaque">{`${formatarDia(item.agendamento.inicio)} · ${item.cliente.nome}`}</Texto>
                  <Texto variante="legenda" cor="textoSuave">
                    {item.carro.marca} {item.carro.modelo} · {item.agendamento.servicos.map((s) => s.nome).join(" + ")}
                    {item.agendamento.endereco ? " · com busca" : ""}
                  </Texto>
                </Cartao>
              ))}
            </Secao>
          ) : null}
        </>
      )}
    </Tela>
  );
}

function Secao({
  titulo,
  quantidade,
  vazio,
  children,
}: {
  titulo: string;
  quantidade: number;
  vazio?: string;
  children: ReactNode;
}) {
  const tema = useTema();
  return (
    <View style={{ gap: tema.espacos.md }}>
      <Texto variante="subtitulo">
        {titulo}
        {quantidade > 0 ? <Texto cor="textoSuave">{` (${quantidade})`}</Texto> : null}
      </Texto>
      {quantidade === 0 && vazio ? <Texto cor="textoSuave">{vazio}</Texto> : children}
    </View>
  );
}
