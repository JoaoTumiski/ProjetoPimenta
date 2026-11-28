import type { Carro, LavaCar, Servico } from "@pimenta/shared";
import { dataHoraRelativa, minutosAtras, valores, type DadosDoLavaCar } from "./comum";

/**
 * Brilho Lava-Car, em Foz do Iguaçu: faz busca e entrega, dois carros, uma
 * lavagem com busca acontecendo agora e outra agendada.
 */

const lavaCar: LavaCar = {
  id: "0b6f4c1e-7a2d-4d8e-9f3a-1c2b3d4e5f60",
  nome: "Brilho Lava-Car",
  codigo: "BRILHO",
  cidade: "Foz do Iguaçu",
  telefone: "(45) 99999-0000",
  taxaBuscaCentavos: 1500,
  prazoCancelamentoHoras: 2,
  tema: { corPrimaria: "#0F4FA8", corSobrePrimaria: "#FFFFFF", logoUrl: null },
};

const servicos: Servico[] = [
  {
    id: "b1b2c3d4-0001-4b00-8000-000000000001",
    nome: "Lavagem simples",
    descricao: "Lavagem externa, secagem e pretinho nos pneus.",
    precoPorPorte: { pequeno: 4000, medio: 5000, grande: 6000 },
    ativo: true,
  },
  {
    id: "b1b2c3d4-0002-4b00-8000-000000000002",
    nome: "Lavagem completa",
    descricao: "Por fora e por dentro: aspiração, painel e vidros.",
    precoPorPorte: { pequeno: 6000, medio: 7000, grande: 8500 },
    ativo: true,
  },
  {
    id: "b1b2c3d4-0003-4b00-8000-000000000003",
    nome: "Cera",
    descricao: "Proteção e brilho na pintura.",
    precoPorPorte: { pequeno: 3000, medio: 3500, grande: 4500 },
    ativo: true,
  },
  {
    id: "b1b2c3d4-0004-4b00-8000-000000000004",
    nome: "Higienização interna",
    descricao: "Bancos, carpete e teto, com extratora.",
    precoPorPorte: { pequeno: 15000, medio: 18000, grande: 22000 },
    ativo: true,
  },
  {
    id: "b1b2c3d4-0005-4b00-8000-000000000005",
    nome: "Lavagem de motor",
    descricao: "Só para carros pequenos e médios.",
    precoPorPorte: { pequeno: 5000, medio: 6000 },
    ativo: true,
  },
];

const carros: Carro[] = [
  {
    id: "a1b2c3d4-0001-4a00-8000-000000000001",
    apelido: "Carro do dia a dia",
    marca: "Chevrolet",
    modelo: "Onix",
    cor: "Prata",
    placa: "ABC1D23",
    porte: "pequeno",
  },
  {
    id: "a1b2c3d4-0002-4a00-8000-000000000002",
    apelido: null,
    marca: "Jeep",
    modelo: "Compass",
    cor: "Preto",
    placa: "BRA2E19",
    porte: "grande",
  },
];

/** Atendimento que está acontecendo agora (a linha do tempo simulada). */
export const ATENDIMENTO_BRILHO_ID = "d1b2c3d4-0001-4d00-8000-000000000001";

export const BRILHO: DadosDoLavaCar = {
  lavaCar,
  cliente: { id: "5d0e1f2a-3b4c-4d5e-8f60-718293a4b5c6", nome: "Ana Souza", email: "ana@exemplo.com" },
  servicos,
  carros,
  agendamentos: [
    {
      id: "e1b2c3d4-0001-4e00-8000-000000000001",
      carroId: carros[0]!.id,
      ...valores(lavaCar, carros[0]!, [servicos[1]!, servicos[2]!], "com_busca"),
      tipoAtendimento: "com_busca",
      inicio: minutosAtras(10),
      status: "em_andamento",
      endereco: {
        logradouro: "Avenida Brasil",
        numero: "1200",
        bairro: "Centro",
        cidade: lavaCar.cidade,
        localizacao: { latitude: -25.5427, longitude: -54.5827 },
      },
      atendimentoId: ATENDIMENTO_BRILHO_ID,
      motivoRecusa: null,
    },
    {
      id: "e1b2c3d4-0002-4e00-8000-000000000002",
      carroId: carros[1]!.id,
      ...valores(lavaCar, carros[1]!, [servicos[1]!], "sem_busca"),
      tipoAtendimento: "sem_busca",
      inicio: dataHoraRelativa(3, 10),
      status: "confirmado",
      endereco: null,
      atendimentoId: null,
      motivoRecusa: null,
    },
  ],
};
