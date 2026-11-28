import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { useAgendaDaEquipe } from "../../features/equipe/hooks/useAgendaDaEquipe";
import { useTema } from "../../features/lava-car/tema";

/**
 * Ao entrar, a equipe cai em Hoje. Sem isso, o grupo (que não tem index)
 * abriria na primeira rota em ordem alfabética: "conta", o Perfil.
 */
export const unstable_settings = { anchor: "hoje" };

/** Abas da equipe do lava-car: Hoje, Pedidos (com quantos esperam resposta) e Perfil. */
export default function LayoutEquipe() {
  const tema = useTema();
  const agenda = useAgendaDaEquipe();
  const pendentes = agenda.data?.filter((item) => item.agendamento.status === "pendente").length ?? 0;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tema.cores.primaria,
        tabBarInactiveTintColor: tema.cores.textoSuave,
      }}
    >
      <Tabs.Screen
        name="hoje"
        options={{
          title: "Hoje",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "today" : "today-outline"} size={size} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="pedidos"
        options={{
          title: "Pedidos",
          tabBarBadge: pendentes > 0 ? pendentes : undefined,
          tabBarBadgeStyle: { backgroundColor: tema.cores.alerta },
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "file-tray-full" : "file-tray-full-outline"} size={size} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="conta"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "person" : "person-outline"} size={size} color={String(color)} />
          ),
        }}
      />
    </Tabs>
  );
}
