import Ionicons from "@expo/vector-icons/Ionicons";
import {
  calcularOrcamento,
  formatarCentavos,
  formatarDiaEHora,
  precoParaPorte,
  type Agendamento,
  type Carro,
} from "@pimenta/shared";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, View } from "react-native";
import { Botao, Tela, Texto } from "../../components";
import { useAgendar } from "../../features/agendamento/hooks/useAgenda";
import {
  alternar,
  alternarServico,
  errosDoPasso,
  montarPedido,
  PASSOS,
  proximosDias,
  rascunhoVazio,
  TITULOS_PASSO,
  type ErrosDoPasso,
  type Passo,
  type Rascunho,
} from "../../features/agendamento/rascunho";
import { useSessao } from "../../features/auth/ProvedorSessao";
import { useCarros } from "../../features/carros/hooks/useCarros";
import { useTema } from "../../features/lava-car/tema";
import { useServicos } from "../../features/servicos/hooks/useServicos";
import { chaves, mensagemDeErro } from "../../services";
import { PassoAtendimento } from "./passos/PassoAtendimento";
import { PassoCarro } from "./passos/PassoCarro";
import { PassoHorario } from "./passos/PassoHorario";
import { PassoResumo } from "./passos/PassoResumo";
import { PassoServicos } from "./passos/PassoServicos";

/**
 * Agendamento em passos (ADR-0026): carro → serviços → levar ou buscar →
 * dia e horário → resumo. O total fica sempre no rodapé. Vira um pedido que
 * o lava-car confirma ou recusa (ADR-0031); o pagamento é no lava-car (ADR-0027).
 */
export function Agendar() {
  const tema = useTema();
  const { lavaCar } = useSessao();
  const clienteDeConsultas = useQueryClient();
  const carros = useCarros();
  const servicos = useServicos();
  const agendar = useAgendar();

  const [rascunho, setRascunho] = useState<Rascunho>(() => rascunhoVazio());
  const [passo, setPasso] = useState<Passo>("carro");
  const [erros, setErros] = useState<ErrosDoPasso>({});
  const dias = useMemo(() => proximosDias(new Date()), []);
  const indice = PASSOS.indexOf(passo);

  // Com um carro só, ele já vem escolhido.
  useEffect(() => {
    const unico = carros.data?.length === 1 ? carros.data[0] : undefined;
    if (unico) setRascunho((r) => (r.carroId === null ? { ...r, carroId: unico.id } : r));
  }, [carros.data]);

  const carro = carros.data?.find((c) => c.id === rascunho.carroId);
  const taxaBusca = lavaCar?.taxaBuscaCentavos ?? null;
  const escolhidos = (servicos.data ?? []).filter((s) => rascunho.servicoIds.includes(s.id));
  const orcamento =
    carro && escolhidos.length > 0
      ? calcularOrcamento({
          servicos: escolhidos,
          porte: carro.porte,
          tipoAtendimento: rascunho.tipoAtendimento ?? "sem_busca",
          taxaBuscaDoLavaCar: taxaBusca,
        })
      : null;

  const mudar = (parcial: Partial<Rascunho>) => {
    setRascunho((r) => ({ ...r, ...parcial }));
    setErros({});
  };

  /** Trocar de carro tira os serviços que não atendem o porte do carro novo. */
  const escolherCarro = (novo: Carro) =>
    mudar({
      carroId: novo.id,
      servicoIds: escolhidos.filter((s) => precoParaPorte(s, novo.porte) !== null).map((s) => s.id),
    });

  const confirmar = () =>
    agendar.mutate(montarPedido(rascunho, lavaCar?.cidade ?? ""), {
      // O horário pode ter lotado enquanto o cliente decidia: recarrega as vagas.
      onError: () => {
        if (rascunho.data) void clienteDeConsultas.invalidateQueries({ queryKey: chaves.horarios(rascunho.data) });
      },
    });

  const avancar = () => {
    const encontrados = errosDoPasso(passo, rascunho);
    if (Object.keys(encontrados).length > 0) {
      setErros(encontrados);
      return;
    }
    if (passo === "resumo") {
      confirmar();
      return;
    }
    setPasso(PASSOS[indice + 1]!);
    setErros({});
  };

  const voltar = () => {
    agendar.reset();
    setPasso(PASSOS[indice - 1]!);
    setErros({});
  };

  if (agendar.isSuccess) {
    return <Agendado agendamento={agendar.data} />;
  }

  if (carros.isPending || servicos.isPending) {
    return (
      <Tela bordas={["bottom"]}>
        <ActivityIndicator color={tema.cores.primaria} style={{ marginTop: tema.espacos.xxl }} />
      </Tela>
    );
  }

  if (carros.isError || servicos.isError) {
    return (
      <Tela bordas={["bottom"]}>
        <Texto cor="textoSuave">Não foi possível carregar seus carros e os serviços.</Texto>
        <Botao
          titulo="Tentar de novo"
          variante="secundario"
          onPress={() => void Promise.all([carros.refetch(), servicos.refetch()])}
        />
      </Tela>
    );
  }

  const rodape = (
    <>
      {orcamento ? (
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" }}>
          <Texto variante="legenda" cor="textoSuave">
            {orcamento.taxaBuscaCentavos !== null ? "Total com busca" : "Total"}
          </Texto>
          <Texto variante="subtitulo" cor="primaria">
            {formatarCentavos(orcamento.totalCentavos)}
          </Texto>
        </View>
      ) : null}
      <View style={{ flexDirection: "row", gap: tema.espacos.sm }}>
        {indice > 0 ? (
          <Botao titulo="Voltar" variante="secundario" onPress={voltar} style={{ flex: 1 }} />
        ) : null}
        <Botao
          titulo={passo === "resumo" ? "Enviar pedido" : "Continuar"}
          onPress={avancar}
          carregando={agendar.isPending}
          style={{ flex: 2 }}
        />
      </View>
    </>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={100}
    >
      {/* key: cada passo começa do topo da rolagem. */}
      <Tela key={passo} bordas={["bottom"]} rodape={rodape}>
        <Cabecalho indice={indice} titulo={TITULOS_PASSO[passo]} />

        {passo === "carro" ? (
          <PassoCarro
            carros={carros.data}
            carroId={rascunho.carroId}
            aoEscolher={escolherCarro}
            erro={erros.carro}
          />
        ) : null}

        {passo === "servicos" && carro ? (
          <PassoServicos
            servicos={servicos.data}
            porte={carro.porte}
            servicoIds={rascunho.servicoIds}
            aoAlternar={(id) => mudar({ servicoIds: alternarServico(rascunho.servicoIds, id) })}
            erro={erros.servicos}
          />
        ) : null}

        {passo === "atendimento" ? (
          <PassoAtendimento
            tipo={rascunho.tipoAtendimento}
            aoMudarTipo={(tipoAtendimento) => mudar({ tipoAtendimento })}
            endereco={rascunho.endereco}
            aoMudarEndereco={(endereco) => mudar({ endereco })}
            taxaBuscaCentavos={taxaBusca}
            cidade={lavaCar?.cidade ?? ""}
            erros={erros}
          />
        ) : null}

        {passo === "horario" ? (
          <PassoHorario
            dias={dias}
            data={rascunho.data}
            aoMudarData={(data) => mudar({ data, inicio: null })}
            inicio={rascunho.inicio}
            aoMudarInicio={(inicio) => mudar({ inicio })}
            erro={erros.horario}
          />
        ) : null}

        {passo === "resumo" && carro && orcamento && rascunho.inicio && rascunho.tipoAtendimento ? (
          <PassoResumo
            carro={carro}
            inicio={rascunho.inicio}
            tipo={rascunho.tipoAtendimento}
            endereco={rascunho.endereco}
            orcamento={orcamento}
            avisos={rascunho.avisos}
            aoAlternarAviso={(aviso) => mudar({ avisos: alternar(rascunho.avisos, aviso) })}
            observacoes={rascunho.observacoes}
            aoMudarObservacoes={(observacoes) => mudar({ observacoes })}
            erro={mensagemDeErro(agendar.error)}
          />
        ) : null}
      </Tela>
    </KeyboardAvoidingView>
  );
}

/** "Passo 2 de 5", barra em segmentos e a pergunta do passo. */
function Cabecalho({ indice, titulo }: { indice: number; titulo: string }) {
  const tema = useTema();
  return (
    <View style={{ gap: tema.espacos.sm }}>
      <View style={{ flexDirection: "row", gap: tema.espacos.xs }}>
        {PASSOS.map((p, i) => (
          <View
            key={p}
            style={{
              flex: 1,
              height: 4,
              borderRadius: tema.raios.pilula,
              backgroundColor: i <= indice ? tema.cores.primaria : tema.cores.borda,
            }}
          />
        ))}
      </View>
      <Texto variante="legenda" cor="textoSuave">
        Passo {indice + 1} de {PASSOS.length}
      </Texto>
      <Texto variante="titulo">{titulo}</Texto>
    </View>
  );
}

/** Depois de enviar: o pedido espera o lava-car confirmar. */
function Agendado({ agendamento }: { agendamento: Agendamento }) {
  const tema = useTema();
  const router = useRouter();

  return (
    <Tela bordas={["bottom"]} style={{ alignItems: "center", paddingTop: tema.espacos.xxl * 2 }}>
      <View
        style={{
          width: 88,
          height: 88,
          borderRadius: tema.raios.pilula,
          backgroundColor: tema.cores.primariaSuave,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name="time-outline" size={48} color={tema.cores.primaria} />
      </View>
      <Texto variante="titulo" centralizado>
        Pedido enviado!
      </Texto>
      <View style={{ gap: tema.espacos.xs, alignItems: "center" }}>
        <Texto variante="destaque" centralizado>
          {formatarDiaEHora(agendamento.inicio)}
        </Texto>
        <Texto cor="textoSuave" centralizado>
          Agora o lava-car confirma. O horário fica guardado para você enquanto isso.
        </Texto>
        <Texto cor="textoSuave" centralizado>
          {agendamento.tipoAtendimento === "com_busca"
            ? "O motorista vai buscar o carro no endereço informado."
            : "Leve o carro até o lava-car no horário marcado."}
        </Texto>
        <Texto cor="textoSuave" centralizado>
          Total de {formatarCentavos(agendamento.totalCentavos)}, pago na hora ao lava-car.
        </Texto>
      </View>
      <Botao titulo="Voltar ao início" onPress={() => router.back()} style={{ alignSelf: "stretch" }} />
    </Tela>
  );
}
