import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { useAgendaDaEquipe } from "../../features/equipe/hooks/useAgendaDaEquipe";
import { useTema } from "../../features/lava-car/tema";

/**
 * Ao entrar, a equipe cai em Pedidos. Sem isso, o grupo (que não tem index)
 * abria na primeira rota em ordem alfabética: "conta", o Perfil.
 */
export const unstable_settings = { anchor: "pedidos" };

/** Abas da equipe do lava-car. A aba Pedidos mostra quantos esperam resposta. */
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
