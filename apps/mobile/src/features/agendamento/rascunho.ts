import {
  paraDataLocal,
  type AvisoDoCarro,
  type Coordenadas,
  type NovoAgendamento,
  type TipoAtendimento,
} from "@pimenta/shared";

/**
 * Rascunho do agendamento enquanto o cliente passa pelos passos da tela
 * Agendar. Fica fora da tela para as regras serem testadas sem interface.
 */

export const PASSOS = ["carro", "servicos", "atendimento", "horario", "resumo"] as const;
export type Passo = (typeof PASSOS)[number];

export const TITULOS_PASSO: Readonly<Record<Passo, string>> = {
  carro: "Qual carro?",
  servicos: "Quais serviços?",
  atendimento: "Você leva ou a gente busca?",
  horario: "Quando?",
  resumo: "Confira e confirme",
};

/**
 * Endereço de busca que o cliente preenche. A cidade não entra: a busca só
 * acontece na cidade do lava-car, então ela vem dele (ver montarPedido).
 */
export interface CamposEndereco {
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  /** Preenchida pelo botão "Usar minha localização"; some se o cliente trocar a rua ou o bairro. */
  localizacao: Coordenadas | null;
}

/** Os campos que o cliente digita (a localização vem do GPS). */
export type CampoDeTextoDoEndereco = Exclude<keyof CamposEndereco, "localizacao">;

export interface Rascunho {
  carroId: string | null;
  servicoIds: string[];
  tipoAtendimento: TipoAtendimento | null;
  endereco: CamposEndereco;
  /** Dia escolhido (AAAA-MM-DD). */
  data: string | null;
  /** Horário escolhido (ISO), um dos horários disponíveis do dia. */
  inicio: string | null;
  /** Avisos marcados no resumo (ex.: corta-corrente). */
  avisos: AvisoDoCarro[];
  /** Texto livre para o lava-car. */
  observacoes: string;
}

export function rascunhoVazio(hoje: Date = new Date()): Rascunho {
  return {
    carroId: null,
    servicoIds: [],
    tipoAtendimento: null,
    endereco: { logradouro: "", numero: "", complemento: "", bairro: "", localizacao: null },
    data: proximosDias(hoje, 1)[0]!,
    inicio: null,
    avisos: [],
    observacoes: "",
  };
}

export type ErrosDoPasso = Partial<Record<"carro" | "servicos" | "tipo" | CampoDeTextoDoEndereco | "horario", string>>;

const OBRIGATORIO = "Preencha este campo.";

/** O que falta para sair do passo. Objeto vazio = pode continuar. */
export function errosDoPasso(passo: Passo, rascunho: Rascunho): ErrosDoPasso {
  const erros: ErrosDoPasso = {};
  switch (passo) {
    case "carro":
      if (!rascunho.carroId) erros.carro = "Escolha um carro.";
      break;
    case "servicos":
      if (rascunho.servicoIds.length === 0) erros.servicos = "Escolha pelo menos um serviço.";
      break;
    case "atendimento":
      if (!rascunho.tipoAtendimento) {
        erros.tipo = "Escolha se você leva o carro ou se a gente busca.";
      } else if (rascunho.tipoAtendimento === "com_busca") {
        for (const campo of ["logradouro", "numero", "bairro"] as const) {
          if (!rascunho.endereco[campo].trim()) erros[campo] = OBRIGATORIO;
        }
      }
      break;
    case "horario":
      if (!rascunho.inicio) erros.horario = "Escolha um horário.";
      break;
    case "resumo":
      break;
  }
  return erros;
}

/**
 * Pedido para a fonte de dados. Só chame depois de todos os passos sem erro.
 * A cidade do endereço de busca é a do lava-car.
 */
export function montarPedido(rascunho: Rascunho, cidadeDoLavaCar: string): NovoAgendamento {
  if (!rascunho.carroId || !rascunho.tipoAtendimento || !rascunho.inicio) {
    throw new Error("Rascunho incompleto");
  }
  const { complemento, localizacao, ...obrigatorios } = rascunho.endereco;
  return {
    carroId: rascunho.carroId,
    servicoIds: rascunho.servicoIds,
    tipoAtendimento: rascunho.tipoAtendimento,
    inicio: rascunho.inicio,
    avisos: rascunho.avisos,
    observacoes: rascunho.observacoes.trim() || null,
    endereco:
      rascunho.tipoAtendimento === "com_busca"
        ? {
            ...obrigatorios,
            cidade: cidadeDoLavaCar,
            ...(complemento.trim() ? { complemento: complemento.trim() } : {}),
            ...(localizacao ? { localizacao } : {}),
          }
        : null,
  };
}

/** Marca ou desmarca um item numa lista (serviço, aviso). */
export function alternar<T>(lista: T[], item: T): T[] {
  return lista.includes(item) ? lista.filter((x) => x !== item) : [...lista, item];
}

/** Marca ou desmarca um serviço. */
export const alternarServico = alternar<string>;

/** Os próximos N dias (AAAA-MM-DD, fuso local), começando hoje. */
export function proximosDias(hoje: Date, quantidade = 14): string[] {
  return Array.from({ length: quantidade }, (_, i) =>
    paraDataLocal(new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + i, 12).toISOString()),
  );
}
