/**
 * Conversão do endereço que o celular devolve (geocodificação reversa do
 * iOS/Android, ADR-0030) para os campos do formulário. Fica sem depender do
 * expo-location para ser testada sem aparelho.
 */

/** O pedaço do resultado do expo-location que usamos. */
export interface ResultadoGeocode {
  street: string | null;
  streetNumber: string | null;
  district: string | null;
  city: string | null;
  subregion: string | null;
}

export interface EnderecoDoGps {
  logradouro: string;
  numero: string;
  bairro: string;
  /** null quando o celular não informa a cidade. */
  cidade: string | null;
}

export function enderecoDoGeocode(resultado: ResultadoGeocode): EnderecoDoGps {
  return {
    logradouro: resultado.street?.trim() ?? "",
    // Às vezes vem faixa de números ("120-150"); fica a primeira para o cliente conferir.
    numero: resultado.streetNumber?.split(/[-–]/)[0]?.trim() ?? "",
    bairro: resultado.district?.trim() ?? "",
    // No Android a cidade às vezes vem em subregion.
    cidade: (resultado.city ?? resultado.subregion)?.trim() || null,
  };
}

/** Compara nomes de cidade sem ligar para acento e maiúsculas ("São José" = "sao jose"). */
export function mesmaCidade(a: string, b: string): boolean {
  const normalizar = (texto: string) =>
    texto
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .trim()
      .toLowerCase();
  return normalizar(a) === normalizar(b);
}
