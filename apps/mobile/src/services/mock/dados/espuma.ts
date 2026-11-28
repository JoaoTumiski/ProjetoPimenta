import type { Carro, LavaCar, Servico } from "@pimenta/shared";
import { dataHoraRelativa, minutosAtras, valores, type DadosDoLavaCar } from "./comum";

/**
 * Espuma Lava Rápido, em Cascavel: outro tema, outro catálogo, **não faz
 * busca** (só "Eu levo o carro") e cancelamento até 24h antes. O cliente tem
 * um carro só, que já vem escolhido no Agendar. A próxima lavagem é um pedido
 * aguardando confirmação, que o lava-car fictício confirma sozinho.
 */

const lavaCar: LavaCar = {
  id: "0b6f4c1e-7a2d-4d8e-9f3a-1c2b3d4e5f61",
  nome: "Espuma Lava Rápido",
  codigo: "ESPUMA",
  cidade: "Cascavel",
  telefone: "(45) 98888-0000",
  taxaBuscaCentavos: null,
  prazoCancelamentoHoras: 24,
  tema: { corPrimaria: "#0B6E4F", corSobrePrimaria: "#FFFFFF", logoUrl: null },
};

const servicos: Servico[] = [
  {
    id: "b2b2c3d4-0001-4b00-8000-000000000001",
    nome: "Lavagem tradicional",
    descricao: "Externa com espuma ativa, secagem e pretinho.",
    precoPorPorte: { pequeno: 3500, medio: 4500, grande: 5500 },
    ativo: true,
  },
  {
    id: "b2b2c3d4-0002-4b00-8000-000000000002",
    nome: "Lavagem com cera",
    descricao: "A tradicional mais cera de carnaúba.",
    precoPorPorte: { pequeno: 5000, medio: 6000, grande: 7500 },
    ativo: true,
  },
  {
    id: "b2b2c3d4-0003-4b00-8000-000000000003",
    nome: "Aspiração completa",
    descricao: "Bancos, tapetes e porta-malas.",
    precoPorPorte: { pequeno: 2000, medio: 2500, grande: 3000 },
    ativo: true,
  },
  {
    id: "b2b2c3d4-0004-4b00-8000-000000000004",
    nome: "Limpeza de bancos de couro",
    descricao: "Limpeza e hidratação do couro.",
    precoPorPorte: { pequeno: 9000, medio: 11000, grande: 13000 },
    ativo: true,
  },
  {
    id: "b2b2c3d4-0005-4b00-8000-000000000005",
    nome: "Polimento cristalizado",
    descricao: "Remove riscos leves e devolve o brilho. Só médios e grandes.",
    precoPorPorte: { medio: 30000, grande: 38000 },
    ativo: true,
  },
];

const carros: Carro[] = [
  {
    id: "a2b2c3d4-0001-4a00-8000-000000000001",
    apelido: "Picape da fazenda",
    marca: "Fiat",
    modelo: "Strada",
    cor: "Branca",
    placa: "RTY5U67",
    porte: "medio",
  },
];

/** Atendimento sem busca acontecendo agora (fluxo curto: fila → lavando → pronto). */
export const ATENDIMENTO_ESPUMA_ID = "d2b2c3d4-0001-4d00-8000-000000000001";

export const ESPUMA: DadosDoLavaCar = {
  lavaCar,
  cliente: { id: "5d0e1f2a-3b4c-4d5e-8f60-718293a4b5c7", nome: "Bruno Lima", email: "bruno@exemplo.com" },
  servicos,
  carros,
  agendamentos: [
    {
      id: "e2b2c3d4-0001-4e00-8000-000000000001",
      carroId: carros[0]!.id,
      ...valores(lavaCar, carros[0]!, [servicos[1]!, servicos[2]!], "sem_busca"),
      tipoAtendimento: "sem_busca",
      inicio: minutosAtras(5),
      status: "em_andamento",
      endereco: null,
      atendimentoId: ATENDIMENTO_ESPUMA_ID,
      motivoRecusa: null,
    },
    {
      id: "e2b2c3d4-0002-4e00-8000-000000000002",
      carroId: carros[0]!.id,
      ...valores(lavaCar, carros[0]!, [servicos[0]!], "sem_busca"),
      tipoAtendimento: "sem_busca",
      inicio: dataHoraRelativa(5, 14),
      status: "pendente",
      endereco: null,
      atendimentoId: null,
      motivoRecusa: null,
    },
  ],
};
