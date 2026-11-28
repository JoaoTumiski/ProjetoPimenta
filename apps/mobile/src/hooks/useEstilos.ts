import { useMemo } from "react";
import { useTema, type Tema } from "../features/lava-car/tema";

/**
 * Cria os estilos de um componente a partir do tema atual e só recria quando
 * o tema muda (troca de lava-car). Cada `*.styles.ts` exporta uma função
 * `criarEstilos(tema)` que é passada aqui.
 */
export function useEstilos<T>(criarEstilos: (tema: Tema) => T): T {
  const tema = useTema();
  return useMemo(() => criarEstilos(tema), [criarEstilos, tema]);
}
