import { BRILHO } from "./brilho";
import type { DadosDoLavaCar } from "./comum";
import { ESPUMA } from "./espuma";

/** Lava-cars do protótipo. Na tela Entrar: BRILHO (Foz do Iguaçu) ou ESPUMA (Cascavel). */
export const LAVA_CARS: readonly DadosDoLavaCar[] = [BRILHO, ESPUMA];

export { ATENDIMENTO_BRILHO_ID, BRILHO } from "./brilho";
export { daquiA, dataHoraRelativa, dataRelativa, type ClienteFicticio, type DadosDoLavaCar } from "./comum";
export { ATENDIMENTO_ESPUMA_ID, ESPUMA } from "./espuma";
