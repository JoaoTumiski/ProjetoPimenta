import type { TemaLavaCar } from "@pimenta/shared";

/**
 * Tema do app. A parte fixa (espaços, raios, tipografia, cores neutras) é igual
 * para todos; a cor primária e o logo vêm do lava-car em tempo de execução
 * (ADR-0014).
 */

export const espacos = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const raios = { sm: 8, md: 12, lg: 20, pilula: 999 } as const;

export const tipografia = {
  titulo: { fontSize: 26, lineHeight: 32, fontWeight: "700" },
  subtitulo: { fontSize: 19, lineHeight: 24, fontWeight: "600" },
  corpo: { fontSize: 16, lineHeight: 22, fontWeight: "400" },
  destaque: { fontSize: 16, lineHeight: 22, fontWeight: "600" },
  legenda: { fontSize: 13, lineHeight: 18, fontWeight: "400" },
} as const;
export type VarianteTexto = keyof typeof tipografia;

const coresNeutras = {
  fundo: "#F5F6F8",
  superficie: "#FFFFFF",
  texto: "#15181C",
  textoSuave: "#5E6773",
  borda: "#E2E5E9",
  sucesso: "#1F9D57",
  alerta: "#C98200",
  erro: "#D14343",
} as const;

export interface Tema {
  cores: typeof coresNeutras & {
    primaria: string;
    sobrePrimaria: string;
    /** Primária bem clara, para fundos de destaque. */
    primariaSuave: string;
  };
  espacos: typeof espacos;
  raios: typeof raios;
  tipografia: typeof tipografia;
  logoUrl: string | null;
}
export type Cor = keyof Tema["cores"];

/** Tema da plataforma, usado antes de o cliente escolher um lava-car. */
export const TEMA_PADRAO: TemaLavaCar = {
  corPrimaria: "#D9480F",
  corSobrePrimaria: "#FFFFFF",
  logoUrl: null,
};

export function criarTema(lavaCar: TemaLavaCar): Tema {
  return {
    cores: {
      ...coresNeutras,
      primaria: lavaCar.corPrimaria,
      sobrePrimaria: lavaCar.corSobrePrimaria,
      primariaSuave: misturar(lavaCar.corPrimaria, "#FFFFFF", 0.88),
    },
    espacos,
    raios,
    tipografia,
    logoUrl: lavaCar.logoUrl,
  };
}

/** Mistura duas cores #RRGGBB; t = 0 devolve a primeira, t = 1 a segunda. */
export function misturar(de: string, para: string, t: number): string {
  const canal = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  const partes = [0, 1, 2].map((i) =>
    Math.round(canal(de, i) + (canal(para, i) - canal(de, i)) * t)
      .toString(16)
      .padStart(2, "0"),
  );
  return `#${partes.join("")}`;
}
