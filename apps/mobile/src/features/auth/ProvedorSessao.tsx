import type { LavaCar } from "@pimenta/shared";
import { useQueryClient } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Sessao } from "../../services";
import { useAplicarTemaLavaCar } from "../lava-car/tema";

/**
 * Estado de quem está usando o app: qual lava-car (tenant) e qual cliente.
 * Escolher o lava-car aplica a marca dele no app inteiro (ADR-0014).
 *
 * Protótipo: fica só em memória; fechar o app volta para a tela Entrar.
 * Guardar no aparelho entra junto com o login de verdade.
 */
interface ValorSessao {
  lavaCar: LavaCar | null;
  sessao: Sessao | null;
  escolherLavaCar: (lavaCar: LavaCar) => void;
  iniciarSessao: (sessao: Sessao) => void;
  sair: () => void;
  /** Sai da conta e volta para a escolha de lava-car. */
  trocarLavaCar: () => void;
}

const ContextoSessao = createContext<ValorSessao | null>(null);

export function ProvedorSessao({ children }: { children: ReactNode }) {
  const aplicarTema = useAplicarTemaLavaCar();
  const clienteDeConsultas = useQueryClient();
  const [lavaCar, setLavaCar] = useState<LavaCar | null>(null);
  const [sessao, setSessao] = useState<Sessao | null>(null);

  const sair = useCallback(() => {
    setSessao(null);
    // Os dados em cache são do cliente que saiu.
    clienteDeConsultas.clear();
  }, [clienteDeConsultas]);

  const valor = useMemo<ValorSessao>(
    () => ({
      lavaCar,
      sessao,
      escolherLavaCar: (escolhido) => {
        setLavaCar(escolhido);
        aplicarTema(escolhido.tema);
      },
      iniciarSessao: setSessao,
      sair,
      trocarLavaCar: () => {
        sair();
        setLavaCar(null);
        aplicarTema(null);
      },
    }),
    [lavaCar, sessao, aplicarTema, sair],
  );

  return <ContextoSessao.Provider value={valor}>{children}</ContextoSessao.Provider>;
}

export function useSessao(): ValorSessao {
  const contexto = useContext(ContextoSessao);
  if (!contexto) {
    throw new Error("useSessao precisa estar dentro de <ProvedorSessao>");
  }
  return contexto;
}
