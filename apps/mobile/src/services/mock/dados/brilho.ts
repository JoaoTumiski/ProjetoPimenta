import type { Agendamento, Carro, LavaCar, Servico } from "@pimenta/shared";
import {
  DAQUI_A_POUCO_MIN,
  DAQUI_A_UMA_HORA_MIN,
  daquiA,
  dataHoraRelativa,
  minutosAtras,
  valores,
  type DadosDoLavaCar,
} from "./comum";

/**
 * Auto Brilho (código BRILHO), em Foz do Iguaçu: faz busca e entrega. O cliente João tem
 * dois carros, uma lavagem com busca acontecendo agora e outra confirmada.
 * Outros clientes deixam pedidos para a equipe responder.
 */

const lavaCar: LavaCar = {
  id: "0b6f4c1e-7a2d-4d8e-9f3a-1c2b3d4e5f60",
  nome: "Auto Brilho",
  codigo: "BRILHO",
  cidade: "Foz do Iguaçu",
  telefone: "(45) 99928-6202",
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

const [simples, completa, cera, higienizacao] = servicos as [Servico, Servico, Servico, Servico, Servico];

const carrosDoJoao: Carro[] = [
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
const [onix, compass] = carrosDoJoao as [Carro, Carro];

const hb20: Carro = {
  id: "a1b2c3d4-0003-4a00-8000-000000000003",
  apelido: null,
  marca: "Hyundai",
  modelo: "HB20",
  cor: "Branco",
  placa: "FOZ3A45",
  porte: "pequeno",
};
const corolla: Carro = {
  id: "a1b2c3d4-0004-4a00-8000-000000000004",
  apelido: null,
  marca: "Toyota",
  modelo: "Corolla",
  cor: "Cinza",
  placa: "PRB7C88",
  porte: "medio",
};
const amarok: Carro = {
  id: "a1b2c3d4-0005-4a00-8000-000000000005",
  apelido: "Picape do trabalho",
  marca: "Volkswagen",
  modelo: "Amarok",
  cor: "Preta",
  placa: "IGU9B12",
  porte: "grande",
};

/** Atendimento do João que está acontecendo agora (a linha do tempo simulada). */
export const ATENDIMENTO_BRILHO_ID = "d1b2c3d4-0001-4d00-8000-000000000001";

const semResposta: Pick<Agendamento, "atendimentoId" | "motivoRecusa" | "avisos" | "observacoes"> = {
  atendimentoId: null,
  motivoRecusa: null,
  avisos: [],
  observacoes: null,
};

export const BRILHO: DadosDoLavaCar = {
  lavaCar,
  equipe: {
    id: "5d0e1f2a-3b4c-4d5e-8f60-0000000000e1",
    nome: "Carlos Ribeiro",
    email: "equipe@brilho.com",
    telefone: "(45) 99999-0001",
    papel: "equipe",
  },
  servicos,
  clientes: [
    {
      usuario: {
        id: "5d0e1f2a-3b4c-4d5e-8f60-718293a4b5c6",
        nome: "João",
        email: "joao@exemplo.com",
        telefone: "(46) 99984-9585",
        papel: "cliente",
      },
      carros: carrosDoJoao,
      agendamentos: [
        {
          id: "e1b2c3d4-0001-4e00-8000-000000000001",
          carroId: onix.id,
          ...valores(lavaCar, onix, [completa, cera], "com_busca"),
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
          avisos: [],
          observacoes: null,
        },
        {
          id: "e1b2c3d4-0002-4e00-8000-000000000002",
          carroId: compass.id,
          ...valores(lavaCar, compass, [completa], "sem_busca"),
          tipoAtendimento: "sem_busca",
          inicio: dataHoraRelativa(3, 10),
          status: "confirmado",
          endereco: null,
          ...semResposta,
        },
      ],
    },
    {
      usuario: {
        id: "5d0e1f2a-3b4c-4d5e-8f60-0000000000b2",
        nome: "Marcos Pereira",
        email: "marcos@exemplo.com",
        telefone: "(45) 99222-3344",
        papel: "cliente",
      },
      carros: [hb20],
      agendamentos: [
        {
          id: "e1b2c3d4-0003-4e00-8000-000000000003",
          carroId: hb20.id,
          ...valores(lavaCar, hb20, [completa], "com_busca"),
          tipoAtendimento: "com_busca",
          inicio: dataHoraRelativa(1, 9),
          status: "pendente",
          endereco: { logradouro: "Rua Almirante Barroso", numero: "500", bairro: "Centro", cidade: lavaCar.cidade },
          ...semResposta,
          avisos: ["corta_corrente", "alarme_ou_chave_presencial"],
          observacoes: "Interfone 12, se ninguém atender pode ligar.",
        },
      ],
    },
    {
      usuario: {
        id: "5d0e1f2a-3b4c-4d5e-8f60-0000000000b3",
        nome: "Juliana Costa",
        email: "juliana@exemplo.com",
        telefone: "(45) 99333-4455",
        papel: "cliente",
      },
      carros: [corolla],
      agendamentos: [
        {
          id: "e1b2c3d4-0004-4e00-8000-000000000004",
          carroId: corolla.id,
          ...valores(lavaCar, corolla, [higienizacao], "sem_busca"),
          tipoAtendimento: "sem_busca",
          inicio: dataHoraRelativa(2, 15),
          status: "pendente",
          endereco: null,
          ...semResposta,
        },
        {
          id: "e1b2c3d4-0006-4e00-8000-000000000006",
          carroId: corolla.id,
          ...valores(lavaCar, corolla, [simples], "sem_busca"),
          tipoAtendimento: "sem_busca",
          // Juliana leva o carro daqui a pouco; Roberto pede busca daqui a 1 hora.
          inicio: daquiA(DAQUI_A_POUCO_MIN),
          status: "confirmado",
          endereco: null,
          ...semResposta,
        },
      ],
    },
    {
      usuario: {
        id: "5d0e1f2a-3b4c-4d5e-8f60-0000000000b4",
        nome: "Roberto Alves",
        email: "roberto@exemplo.com",
        telefone: null,
        papel: "cliente",
      },
      carros: [amarok],
      agendamentos: [
        {
          id: "e1b2c3d4-0005-4e00-8000-000000000005",
          carroId: amarok.id,
          ...valores(lavaCar, amarok, [simples], "com_busca"),
          tipoAtendimento: "com_busca",
          inicio: daquiA(DAQUI_A_UMA_HORA_MIN),
          status: "confirmado",
          endereco: { logradouro: "Avenida das Cataratas", numero: "3000", bairro: "Vila Yolanda", cidade: lavaCar.cidade },
          ...semResposta,
        },
      ],
    },
  ],
  atendimentos: [],
};
