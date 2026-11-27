/**
 * Etapas da linha do tempo (estilo iFood).
 *
 * A lista e a ordem são fixas para todos os lava-cars (ADR-0017).
 * Só os textos exibidos (ROTULOS_ETAPA) podem ser ajustados sem mudar a estrutura.
 */

export const TIPOS_ATENDIMENTO = ["com_busca", "sem_busca"] as const;
export type TipoAtendimento = (typeof TIPOS_ATENDIMENTO)[number];

export const ETAPAS = [
  "a_caminho",
  "chegamos_na_origem",
  "levando_o_carro",
  "na_fila",
  "lavando",
  "pronto",
  "entregando",
  "entregue",
] as const;
export type Etapa = (typeof ETAPAS)[number];

export const ROTULOS_ETAPA: Readonly<Record<Etapa, string>> = {
  a_caminho: "A caminho",
  chegamos_na_origem: "Chegamos",
  levando_o_carro: "Levando o carro",
  na_fila: "Na fila de espera",
  lavando: "Lavando",
  pronto: "Pronto",
  entregando: "Entregando o carro",
  entregue: "Entregue",
};

/** Sequência de etapas de cada tipo de atendimento, na ordem em que acontecem. */
export const FLUXOS: Readonly<Record<TipoAtendimento, readonly Etapa[]>> = {
  com_busca: ETAPAS,
  sem_busca: ["na_fila", "lavando", "pronto"],
};

export function etapasDoFluxo(tipo: TipoAtendimento): readonly Etapa[] {
  return FLUXOS[tipo];
}

export function primeiraEtapa(tipo: TipoAtendimento): Etapa {
  const etapas = FLUXOS[tipo];
  return etapas[0] as Etapa;
}

export function etapaFinal(tipo: TipoAtendimento): Etapa {
  const etapas = FLUXOS[tipo];
  return etapas[etapas.length - 1] as Etapa;
}

export function pertenceAoFluxo(tipo: TipoAtendimento, etapa: Etapa): boolean {
  return FLUXOS[tipo].includes(etapa);
}

/** Posição da etapa no fluxo (0 = primeira). Lança erro se a etapa não existe no fluxo. */
export function indiceDaEtapa(tipo: TipoAtendimento, etapa: Etapa): number {
  const indice = FLUXOS[tipo].indexOf(etapa);
  if (indice === -1) {
    throw new Error(`A etapa "${etapa}" não faz parte do fluxo "${tipo}".`);
  }
  return indice;
}

/** Próxima etapa do fluxo, ou null se a etapa atual já é a final. */
export function proximaEtapa(tipo: TipoAtendimento, atual: Etapa): Etapa | null {
  const etapas = FLUXOS[tipo];
  const proxima = etapas[indiceDaEtapa(tipo, atual) + 1];
  return proxima ?? null;
}

export function ehEtapaFinal(tipo: TipoAtendimento, etapa: Etapa): boolean {
  return proximaEtapa(tipo, etapa) === null;
}

/**
 * Progresso de 0 a 1 para desenhar a barra.
 * A primeira etapa já conta como iniciada; a etapa final vale 1.
 */
export function progresso(tipo: TipoAtendimento, atual: Etapa): number {
  const total = FLUXOS[tipo].length;
  return (indiceDaEtapa(tipo, atual) + 1) / total;
}
