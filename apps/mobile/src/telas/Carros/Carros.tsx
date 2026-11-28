import { useRouter } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { Botao, Tela, Texto } from "../../components";
import { CartaoCarro } from "../../features/carros/components/CartaoCarro";
import { useCarros } from "../../features/carros/hooks/useCarros";
import { useTema } from "../../features/lava-car/tema";

/** Carros do cliente. O porte de cada um define o preço dos serviços (ADR-0026). */
export function Carros() {
  const tema = useTema();
  const router = useRouter();
  const carros = useCarros();

  return (
    <Tela bordas={["top"]} aoAtualizar={() => carros.refetch()}>
      <View style={{ gap: 2 }}>
        <Texto variante="titulo">Seus carros</Texto>
        <Texto cor="textoSuave">O porte do carro define o preço dos serviços.</Texto>
      </View>

      {carros.isPending ? (
        <ActivityIndicator color={tema.cores.primaria} style={{ marginTop: tema.espacos.xxl }} />
      ) : carros.isError ? (
        <View style={{ gap: tema.espacos.md }}>
          <Texto cor="textoSuave">Não foi possível carregar seus carros.</Texto>
          <Botao titulo="Tentar de novo" variante="secundario" onPress={() => void carros.refetch()} />
        </View>
      ) : (
        <>
          {carros.data.length === 0 ? (
            <Texto cor="textoSuave">Cadastre seu primeiro carro para agendar.</Texto>
          ) : (
            <View style={{ gap: tema.espacos.md }}>
              {carros.data.map((carro) => (
                <CartaoCarro key={carro.id} carro={carro} />
              ))}
            </View>
          )}
          <Botao titulo="Adicionar carro" variante="secundario" onPress={() => router.push("/carro/novo")} />
        </>
      )}
    </Tela>
  );
}
