import { nomeDoCarro, ROTULOS_PORTE, type Carro } from "@pimenta/shared";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { Botao, Opcao, Texto } from "../../../components";
import { useTema } from "../../../features/lava-car/tema";

export function PassoCarro({
  carros,
  carroId,
  aoEscolher,
  erro,
}: {
  carros: Carro[];
  carroId: string | null;
  aoEscolher: (carro: Carro) => void;
  erro?: string;
}) {
  const tema = useTema();
  const router = useRouter();

  return (
    <View style={{ gap: tema.espacos.md }}>
      {carros.length === 0 ? (
        <Texto cor="textoSuave">Você ainda não cadastrou nenhum carro.</Texto>
      ) : (
        carros.map((carro) => (
          <Opcao key={carro.id} selecionada={carro.id === carroId} onPress={() => aoEscolher(carro)}>
            <Texto variante="destaque">{nomeDoCarro(carro)}</Texto>
            <Texto variante="legenda" cor="textoSuave">
              {carro.marca} {carro.modelo} · {carro.placa} · Porte {ROTULOS_PORTE[carro.porte].toLowerCase()}
            </Texto>
          </Opcao>
        ))
      )}
      {erro ? <Texto cor="erro">{erro}</Texto> : null}
      <Botao titulo="Adicionar carro" variante="texto" onPress={() => router.push("/carro/novo")} />
    </View>
  );
}
