import { useRef } from "react";
import { View } from "react-native";
import { CampoTexto, type ReferenciaCampo } from "../../../components";
import { useTema } from "../../lava-car/tema";
import type { CampoDeTextoDoEndereco, CamposEndereco as Campos, ErrosDoPasso } from "../rascunho";

/** Endereço onde o motorista busca e entrega o carro (a cidade é a do lava-car). */
export function CamposEndereco({
  valor,
  aoMudar,
  erros,
}: {
  valor: Campos;
  aoMudar: (endereco: Campos) => void;
  erros: ErrosDoPasso;
}) {
  const tema = useTema();
  const numero = useRef<ReferenciaCampo>(null);
  const complemento = useRef<ReferenciaCampo>(null);
  const bairro = useRef<ReferenciaCampo>(null);
  // Trocar a rua ou o bairro muda o lugar: a posição do GPS deixa de valer.
  const mudar = (campo: CampoDeTextoDoEndereco) => (texto: string) =>
    aoMudar({
      ...valor,
      [campo]: texto,
      ...(campo === "logradouro" || campo === "bairro" ? { localizacao: null } : {}),
    });

  return (
    <View style={{ gap: tema.espacos.md }}>
      <CampoTexto
        rotulo="Rua"
        placeholder="Ex.: Rua das Flores"
        value={valor.logradouro}
        onChangeText={mudar("logradouro")}
        erro={erros.logradouro}
        autoCapitalize="words"
        textContentType="streetAddressLine1"
        returnKeyType="next"
        onSubmitEditing={() => numero.current?.focus()}
      />
      <View style={{ flexDirection: "row", gap: tema.espacos.md }}>
        <View style={{ flex: 1 }}>
          <CampoTexto
            ref={numero}
            rotulo="Número"
            value={valor.numero}
            onChangeText={mudar("numero")}
            erro={erros.numero}
            keyboardType="numbers-and-punctuation"
            returnKeyType="next"
            onSubmitEditing={() => complemento.current?.focus()}
          />
        </View>
        <View style={{ flex: 2 }}>
          <CampoTexto
            ref={complemento}
            rotulo="Complemento (opcional)"
            placeholder="Ap. 12"
            value={valor.complemento}
            onChangeText={mudar("complemento")}
            returnKeyType="next"
            onSubmitEditing={() => bairro.current?.focus()}
          />
        </View>
      </View>
      <CampoTexto
        ref={bairro}
        rotulo="Bairro"
        value={valor.bairro}
        onChangeText={mudar("bairro")}
        erro={erros.bairro}
        autoCapitalize="words"
        returnKeyType="done"
      />
    </View>
  );
}
