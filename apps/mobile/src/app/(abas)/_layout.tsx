import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { useTema } from "../../features/lava-car/tema";

/** Abas do cliente logado. Agendar abre por cima delas, pelo botão da Início. */
export default function LayoutAbas() {
  const tema = useTema();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tema.cores.primaria,
        tabBarInactiveTintColor: tema.cores.textoSuave,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "home" : "home-outline"} size={size} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="carros"
        options={{
          title: "Carros",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "car-sport" : "car-sport-outline"} size={size} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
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
