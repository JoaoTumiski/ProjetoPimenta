import type { FonteDeDados } from "./fonte-de-dados";
import { criarFonteMock } from "./mock/fonte-mock";
import { reiniciarSimulacao } from "./mock/simulacao-atendimento";

/**
 * Fonte de dados usada pelo app inteiro.
 *
 * Hoje sempre a fictícia. Quando a API existir, a escolha passa a ser por
 * variável de ambiente (ex.: EXPO_PUBLIC_FONTE_DE_DADOS=api) e a fonte HTTP
 * entra aqui, sem mudar telas nem hooks.
 */
export const fonteDeDados: FonteDeDados = criarFonteMock();

/**
 * Atalhos que só existem no protótipo (ex.: recomeçar a linha do tempo
 * simulada). Com a API, vira null e as telas escondem esses botões.
 */
export const ferramentasDoPrototipo: { reiniciarLinhaDoTempo: () => void } | null = {
  reiniciarLinhaDoTempo: reiniciarSimulacao,
};

export * from "./fonte-de-dados";
export { chaves, criarClienteDeConsultas } from "./consultas";
