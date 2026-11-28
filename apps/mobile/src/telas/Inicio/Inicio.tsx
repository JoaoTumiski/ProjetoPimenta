import { paraDataLocal, primeiroNome } from "@pimenta/shared";
import { useRouter } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { Botao, Tela, Texto } from "../../components";
import { CartaoAgendamento } from "../../features/agendamento/components/CartaoAgendamento";
import { useAgendamentos } from "../../features/agendamento/hooks/useAgenda";
import { useSessao } from "../../features/auth/ProvedorSessao";
import { useCarros } from "../../features/carros/hooks/useCarros";
import { useTema } from "../../features/lava-car/tema";
import { CartaoAtendimentoAtual } from "../../features/linha-do-tempo/components/CartaoAtendimentoAtual";
import { useAtendimento } from "../../features/linha-do-tempo/hooks/useAtendimento";

/** Início do cliente: o que está acontecendo agora e os próximos agendamentos. */
export function Inicio() {
  const tema = useTema();
  const router = useRouter();
  const { sessao, lavaCar } = useSessao();
  const agendamentos = useAgendamentos();
  const carros = useCarros();

  // O que está acontecendo agora; se nada, o último concluído hoje (para o cliente ver o "Entregue").
  const hoje = paraDataLocal(new Date().toISOString());
  const emAndamento =
    agendamentos.data?.find((a) => a.status === "em_andamento") ??
    agendamentos.data
      ?.filter((a) => a.status === "concluido" && a.atendimentoId && paraDataLocal(a.inicio) === hoje)
      .sort((a, b) => b.inicio.localeCompare(a.inicio))[0] ??
    null;
  const atendimento = useAtendimento(emAndamento?.atendimentoId ?? null);
  const agora = Date.now();
  // Pedidos ainda por vir, inclusive os recusados (para o cliente ver o motivo e pedir de novo).
  const proximos = (agendamentos.data ?? [])
    .filter(
      (a) =>
        ["pendente", "confirmado", "recusado"].includes(a.status) && new Date(a.inicio).getTime() > agora,
    )
    .sort((a, b) => a.inicio.localeCompare(b.inicio));

  const carroPorId = (id: string) => carros.data?.find((c) => c.id === id);
  const carregando = agendamentos.isPending || carros.isPending;
  const nome = sessao ? primeiroNome(sessao.usuario) : "";

  const atualizar = () =>
    Promise.all([agendamentos.refetch(), atendimento.refetch(), carros.refetch()]);

  return (
    <Tela bordas={["top"]} aoAtualizar={atualizar}>
      <View style={{ gap: 2 }}>
        <Texto variante="titulo">Olá, {nome}!</Texto>
        <Texto cor="textoSuave">{lavaCar?.nome}</Texto>
      </View>

      <Botao titulo="Agendar lavagem" onPress={() => router.push("/agendar")} />

      {carregando ? (
        <ActivityIndicator color={tema.cores.primaria} style={{ marginTop: tema.espacos.xxl }} />
      ) : agendamentos.isError ? (
        <View style={{ gap: tema.espacos.md }}>
          <Texto cor="textoSuave">Não foi possível carregar seus dados.</Texto>
          <Botao titulo="Tentar de novo" variante="secundario" onPress={() => void atualizar()} />
        </View>
      ) : (
        <>
          {atendimento.data ? (
            <CartaoAtendimentoAtual
              atendimento={atendimento.data}
              carro={carroPorId(atendimento.data.carroId)}
              onPress={() =>
                router.push({ pathname: "/atendimento/[id]", params: { id: atendimento.data.id } })
              }
            />
          ) : null}

          <Secao titulo="Próximas lavagens">
            {proximos.length === 0 ? (
              <Texto cor="textoSuave">Nenhuma lavagem agendada.</Texto>
            ) : (
              proximos.map((agendamento) => (
                <CartaoAgendamento
                  key={agendamento.id}
                  agendamento={agendamento}
                  carro={carroPorId(agendamento.carroId)}
                  onPress={() => router.push({ pathname: "/agendamento/[id]", params: { id: agendamento.id } })}
                />
              ))
            )}
          </Secao>

        </>
      )}
    </Tela>
  );
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  const tema = useTema();
  return (
    <View style={{ gap: tema.espacos.md }}>
      <Texto variante="subtitulo">{titulo}</Texto>
      {children}
    </View>
  );
}
