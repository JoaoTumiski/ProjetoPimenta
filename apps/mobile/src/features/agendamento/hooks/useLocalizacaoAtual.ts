import type { Coordenadas } from "@pimenta/shared";
import { useMutation } from "@tanstack/react-query";
import * as Location from "expo-location";
import { ErroDeNegocio } from "../../../services";
import { enderecoDoGeocode, type EnderecoDoGps } from "../localizacao";

export interface LocalizacaoAtual extends EnderecoDoGps {
  localizacao: Coordenadas;
}

/** Uma posição de até 1 minuto atrás serve e evita esperar o GPS. */
const IDADE_MAXIMA_MS = 60_000;
const PRECISAO_ACEITAVEL_M = 50;

/**
 * Pega a posição do celular (pede permissão na hora) e converte em endereço
 * pelo próprio sistema, sem serviço pago nem chave (ADR-0030).
 */
export function useLocalizacaoAtual() {
  return useMutation({
    mutationFn: async (): Promise<LocalizacaoAtual> => {
      const permissao = await Location.requestForegroundPermissionsAsync();
      if (!permissao.granted) {
        throw new ErroDeNegocio(
          "Sem permissão para usar sua localização. Preencha à mão ou libere a localização para o app nos Ajustes.",
        );
      }
      if (!(await Location.hasServicesEnabledAsync())) {
        throw new ErroDeNegocio("A localização do celular está desligada. Ligue ou preencha o endereço à mão.");
      }

      const posicao =
        (await Location.getLastKnownPositionAsync({
          maxAge: IDADE_MAXIMA_MS,
          requiredAccuracy: PRECISAO_ACEITAVEL_M,
        })) ?? (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High }));
      const { latitude, longitude } = posicao.coords;

      const [resultado] = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (!resultado) {
        throw new ErroDeNegocio("Não encontramos um endereço para a sua localização. Preencha à mão.");
      }
      return { ...enderecoDoGeocode(resultado), localizacao: { latitude, longitude } };
    },
  });
}
