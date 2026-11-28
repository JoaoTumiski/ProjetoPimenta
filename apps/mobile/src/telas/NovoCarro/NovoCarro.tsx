import { novoCarroSchema, type Porte } from "@pimenta/shared";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { KeyboardAvoidingView, Platform } from "react-native";
import { Botao, CampoTexto, Tela, Texto, type ReferenciaCampo } from "../../components";
import { EscolhaPorte } from "../../features/carros/components/EscolhaPorte";
import { useAdicionarCarro } from "../../features/carros/hooks/useCarros";
import { mensagemDeErro } from "../../services";

type Campo = "marca" | "modelo" | "cor" | "placa" | "porte";

const OBRIGATORIO = "Preencha este campo.";

/** Cadastro de carro. Depois de salvar, volta para a lista. */
export function NovoCarro() {
  const router = useRouter();
  const adicionar = useAdicionarCarro();
  const [apelido, setApelido] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [cor, setCor] = useState("");
  const [placa, setPlaca] = useState("");
  const [porte, setPorte] = useState<Porte | null>(null);
  const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});

  const campoModelo = useRef<ReferenciaCampo>(null);
  const campoCor = useRef<ReferenciaCampo>(null);
  const campoPlaca = useRef<ReferenciaCampo>(null);

  const salvar = () => {
    const novosErros: Partial<Record<Campo, string>> = {};
    if (!marca.trim()) novosErros.marca = OBRIGATORIO;
    if (!modelo.trim()) novosErros.modelo = OBRIGATORIO;
    if (!cor.trim()) novosErros.cor = OBRIGATORIO;
    if (!porte) novosErros.porte = "Escolha o porte.";

    const resultado = novoCarroSchema.safeParse({
      apelido: apelido.trim() || null,
      marca,
      modelo,
      cor,
      // Aceita "ABC-1234" ou com espaço: guarda só letras e números.
      placa: placa.replace(/[^a-z0-9]/gi, ""),
      porte,
    });
    if (!resultado.success) {
      const erroDePlaca = resultado.error.issues.find((issue) => issue.path[0] === "placa");
      if (erroDePlaca) novosErros.placa = placa.trim() ? erroDePlaca.message : OBRIGATORIO;
    }

    setErros(novosErros);
    if (!resultado.success || Object.keys(novosErros).length > 0) return;

    adicionar.mutate(resultado.data, { onSuccess: () => router.back() });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={100}
    >
      <Tela bordas={["bottom"]}>
        <CampoTexto
          rotulo="Apelido (opcional)"
          placeholder="Ex.: Carro do trabalho"
          value={apelido}
          onChangeText={setApelido}
          returnKeyType="next"
        />
        <CampoTexto
          rotulo="Marca"
          placeholder="Ex.: Chevrolet"
          value={marca}
          onChangeText={setMarca}
          erro={erros.marca}
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => campoModelo.current?.focus()}
        />
        <CampoTexto
          ref={campoModelo}
          rotulo="Modelo"
          placeholder="Ex.: Onix"
          value={modelo}
          onChangeText={setModelo}
          erro={erros.modelo}
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => campoCor.current?.focus()}
        />
        <CampoTexto
          ref={campoCor}
          rotulo="Cor"
          placeholder="Ex.: Prata"
          value={cor}
          onChangeText={setCor}
          erro={erros.cor}
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => campoPlaca.current?.focus()}
        />
        <CampoTexto
          ref={campoPlaca}
          rotulo="Placa"
          placeholder="ABC1D23"
          value={placa}
          onChangeText={setPlaca}
          erro={erros.placa}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={8}
          returnKeyType="done"
        />
        <EscolhaPorte valor={porte} aoMudar={setPorte} erro={erros.porte} />
        {adicionar.error ? <Texto cor="erro">{mensagemDeErro(adicionar.error)}</Texto> : null}
        <Botao titulo="Salvar carro" carregando={adicionar.isPending} onPress={salvar} />
      </Tela>
    </KeyboardAvoidingView>
  );
}
