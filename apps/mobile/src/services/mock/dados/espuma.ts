import type { Agendamento, Carro, LavaCar, Servico } from "@pimenta/shared";
import { DAQUI_A_POUCO_MIN, daquiA, dataHoraRelativa, minutosAtras, valores, type DadosDoLavaCar } from "./comum";

/**
 * Espuma Lava Rápido, em Cascavel: outro tema, outro catálogo, busca e
 * entrega por R$ 10 e cancelamento até 24h antes. O cliente Bruno tem um
 * carro só, que já vem escolhido no Agendar, e um pedido esperando a equipe
 * responder; a Carla pediu com busca.
 */

const lavaCar: LavaCar = {
  id: "0b6f4c1e-7a2d-4d8e-9f3a-1c2b3d4e5f61",
  nome: "Espuma Lava Rápido",
  codigo: "ESPUMA",
  cidade: "Cascavel",
  telefone: "(45) 98888-0000",
  taxaBuscaCentavos: 1000,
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

const [tradicional, comCera, aspiracao] = servicos as [Servico, Servico, Servico, Servico, Servico];

const strada: Carro = {
  id: "a2b2c3d4-0001-4a00-8000-000000000001",
  apelido: "Picape da fazenda",
  marca: "Fiat",
  modelo: "Strada",
  cor: "Branca",
  placa: "RTY5U67",
  porte: "medio",
};
const kwid: Carro = {
  id: "a2b2c3d4-0002-4a00-8000-000000000002",
  apelido: null,
  marca: "Renault",
  modelo: "Kwid",
  cor: "Vermelho",
  placa: "CVL2K34",
  porte: "pequeno",
};
const s10: Carro = {
  id: "a2b2c3d4-0003-4a00-8000-000000000003",
  apelido: null,
  marca: "Chevrolet",
  modelo: "S10",
  cor: "Prata",
  placa: "OES8M90",
  porte: "grande",
};

/** Atendimento sem busca do Bruno acontecendo agora (fluxo curto: fila → lavando → pronto). */
export const ATENDIMENTO_ESPUMA_ID = "d2b2c3d4-0001-4d00-8000-000000000001";

const semResposta: Pick<Agendamento, "endereco" | "atendimentoId" | "motivoRecusa" | "avisos" | "observacoes"> = {
  endereco: null,
  atendimentoId: null,
  motivoRecusa: null,
  avisos: [],
  observacoes: null,
};

export const ESPUMA: DadosDoLavaCar = {
  lavaCar,
  equipe: {
    id: "5d0e1f2a-3b4c-4d5e-8f60-0000000000e2",
    nome: "Fernanda Luz",
    email: "equipe@espuma.com",
    telefone: "(45) 98888-0001",
    papel: "equipe",
  },
  servicos,
  clientes: [
    {
      usuario: {
        id: "5d0e1f2a-3b4c-4d5e-8f60-718293a4b5c7",
        nome: "Bruno Lima",
        email: "bruno@exemplo.com",
        telefone: "(45) 98111-2233",
        papel: "cliente",
      },
      carros: [strada],
      agendamentos: [
        {
          id: "e2b2c3d4-0001-4e00-8000-000000000001",
          carroId: strada.id,
          ...valores(lavaCar, strada, [comCera, aspiracao], "sem_busca"),
          tipoAtendimento: "sem_busca",
          inicio: minutosAtras(5),
          status: "em_andamento",
          endereco: null,
          atendimentoId: ATENDIMENTO_ESPUMA_ID,
          motivoRecusa: null,
          avisos: [],
          observacoes: null,
        },
        {
          id: "e2b2c3d4-0002-4e00-8000-000000000002",
          carroId: strada.id,
          ...valores(lavaCar, strada, [tradicional], "sem_busca"),
          tipoAtendimento: "sem_busca",
          inicio: dataHoraRelativa(5, 14),
          status: "pendente",
          ...semResposta,
        },
      ],
    },
    {
      usuario: {
        id: "5d0e1f2a-3b4c-4d5e-8f60-0000000000c2",
        nome: "Carla Mendes",
        email: "carla@exemplo.com",
        telefone: "(45) 98222-3344",
        papel: "cliente",
      },
      carros: [kwid],
      agendamentos: [
        {
          id: "e2b2c3d4-0003-4e00-8000-000000000003",
          carroId: kwid.id,
          ...valores(lavaCar, kwid, [tradicional, aspiracao], "com_busca"),
          tipoAtendimento: "com_busca",
          inicio: dataHoraRelativa(1, 10),
          status: "pendente",
          ...semResposta,
          endereco: { logradouro: "Rua Paraná", numero: "1500", bairro: "Centro", cidade: lavaCar.cidade },
          avisos: ["cadeirinha"],
          observacoes: "Pode tirar a cadeirinha para aspirar, mas deixa no banco de trás depois.",
        },
      ],
    },
    {
      usuario: {
        id: "5d0e1f2a-3b4c-4d5e-8f60-0000000000c3",
        nome: "Pedro Rocha",
        email: "pedro@exemplo.com",
        telefone: null,
        papel: "cliente",
      },
      carros: [s10],
      agendamentos: [
        {
          id: "e2b2c3d4-0004-4e00-8000-000000000004",
          carroId: s10.id,
          ...valores(lavaCar, s10, [comCera], "sem_busca"),
          tipoAtendimento: "sem_busca",
          inicio: dataHoraRelativa(2, 9),
          status: "confirmado",
          ...semResposta,
        },
        {
          id: "e2b2c3d4-0005-4e00-8000-000000000005",
          carroId: s10.id,
          ...valores(lavaCar, s10, [tradicional, aspiracao], "sem_busca"),
          tipoAtendimento: "sem_busca",
          inicio: daquiA(DAQUI_A_POUCO_MIN),
          status: "confirmado",
          ...semResposta,
        },
      ],
    },
  ],
  atendimentos: [],
};
