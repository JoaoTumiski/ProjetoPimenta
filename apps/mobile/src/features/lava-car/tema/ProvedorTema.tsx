import type { TemaLavaCar } from "@pimenta/shared";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { criarTema, TEMA_PADRAO, type Tema } from "./tema";

interface ValorContextoTema {
  tema: Tema;
  /** Troca a marca do app para a do lava-car (ou volta à padrão com null). */
  aplicarTemaLavaCar: (tema: TemaLavaCar | null) => void;
}

const ContextoTema = createContext<ValorContextoTema | null>(null);

export function ProvedorTema({ children }: { children: ReactNode }) {
  const [temaLavaCar, setTemaLavaCar] = useState<TemaLavaCar>(TEMA_PADRAO);

  const valor = useMemo<ValorContextoTema>(
    () => ({
      tema: criarTema(temaLavaCar),
      aplicarTemaLavaCar: (novo) => setTemaLavaCar(novo ?? TEMA_PADRAO),
    }),
    [temaLavaCar],
  );

  return <ContextoTema.Provider value={valor}>{children}</ContextoTema.Provider>;
}

function useContextoTema(): ValorContextoTema {
  const contexto = useContext(ContextoTema);
  if (!contexto) {
    throw new Error("useTema precisa estar dentro de <ProvedorTema>");
  }
  return contexto;
}

export function useTema(): Tema {
  return useContextoTema().tema;
}

export function useAplicarTemaLavaCar() {
  return useContextoTema().aplicarTemaLavaCar;
}
