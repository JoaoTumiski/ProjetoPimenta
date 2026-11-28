import { useMutation } from "@tanstack/react-query";
import { fonteDeDados } from "../../../services";
import { useSessao } from "../ProvedorSessao";

export function useEntrar() {
  const { lavaCar, iniciarSessao } = useSessao();
  return useMutation({
    mutationFn: ({ email, senha }: { email: string; senha: string }) =>
      fonteDeDados.auth.entrar(lavaCar?.id ?? "", email, senha),
    onSuccess: iniciarSessao,
  });
}
