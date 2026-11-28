import { useMutation } from "@tanstack/react-query";
import { ErroDeNegocio, fonteDeDados } from "../../../services";
import { useSessao } from "../../auth/ProvedorSessao";

/** Procura o lava-car pelo código (ADR-0021) e, se achar, entra nele. */
export function useBuscarLavaCar() {
  const { escolherLavaCar } = useSessao();
  return useMutation({
    mutationFn: async (codigo: string) => {
      const lavaCar = await fonteDeDados.lavaCar.buscarPorCodigo(codigo);
      if (!lavaCar) {
        throw new ErroDeNegocio("Não encontramos um lava-car com esse código. Confira com o lava-car.");
      }
      return lavaCar;
    },
    onSuccess: escolherLavaCar,
  });
}
