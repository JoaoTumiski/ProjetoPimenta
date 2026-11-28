import type { Endereco } from "./schemas";

/**
 * Link para o motorista abrir o endereço no mapa (Google Maps: abre o app se
 * estiver instalado, senão o site). Com as coordenadas do GPS do cliente
 * (ADR-0030), vai direto ao ponto; sem elas, procura pelo texto.
 */
export function linkDoMapa(endereco: Endereco): string {
  if (endereco.localizacao) {
    const { latitude, longitude } = endereco.localizacao;
    return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  }
  const texto = [`${endereco.logradouro}, ${endereco.numero}`, endereco.bairro, endereco.cidade].join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(texto)}`;
}
