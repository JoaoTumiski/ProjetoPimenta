import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { ProvedorSessao, useSessao } from "../features/auth/ProvedorSessao";
import { ProvedorTema, useTema, type Tema } from "../features/lava-car/tema";
import { criarClienteDeConsultas } from "../services";

export default function LayoutRaiz() {
  const [clienteDeConsultas] = useState(criarClienteDeConsultas);

  return (
    <QueryClientProvider client={clienteDeConsultas}>
      <ProvedorTema>
        <ProvedorSessao>
          <StatusBar style="dark" />
          <Navegacao />
        </ProvedorSessao>
      </ProvedorTema>
    </QueryClientProvider>
  );
}

/**
 * Cada grupo de telas só existe no estado certo: sem lava-car → Entrar;
 * com lava-car e sem login → Login; cliente → abas do cliente; equipe → abas
 * da equipe (ADR-0033). O Expo Router leva para a primeira tela permitida
 * sozinho quando o estado muda.
 */
function Navegacao() {
  const { lavaCar, sessao } = useSessao();
  const tema = useTema();
  const papel = sessao?.usuario.papel ?? null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={lavaCar === null}>
        <Stack.Screen name="entrar" />
      </Stack.Protected>
      <Stack.Protected guard={lavaCar !== null && sessao === null}>
        <Stack.Screen name="login" />
      </Stack.Protected>
      <Stack.Protected guard={papel === "equipe"}>
        <Stack.Screen name="(equipe)" />
      </Stack.Protected>
      <Stack.Protected guard={papel === "cliente"}>
        <Stack.Screen name="(abas)" />
        <Stack.Screen name="atendimento/[id]" options={cabecalho(tema, "Acompanhar lavagem")} />
        <Stack.Screen name="carro/novo" options={cabecalho(tema, "Novo carro")} />
        <Stack.Screen name="agendar" options={cabecalho(tema, "Agendar lavagem")} />
        <Stack.Screen name="agendamento/[id]" options={cabecalho(tema, "Agendamento")} />
      </Stack.Protected>
    </Stack>
  );
}

/** Cabeçalho das telas empilhadas sobre as abas (com botão de voltar). */
function cabecalho(tema: Tema, titulo: string) {
  return {
    headerShown: true,
    title: titulo,
    headerBackTitle: "Voltar",
    headerTintColor: tema.cores.primaria,
    headerStyle: { backgroundColor: tema.cores.fundo },
    headerShadowVisible: false,
  };
}
