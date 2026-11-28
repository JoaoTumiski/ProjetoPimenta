import { novoAgendamentoSchema } from "@pimenta/shared";
import { describe, expect, it } from "vitest";
import {
  alternarServico,
  errosDoPasso,
  montarPedido,
  proximosDias,
  rascunhoVazio,
  type Rascunho,
} from "../../../src/features/agendamento/rascunho";
import { enderecoDoGeocode, mesmaCidade } from "../../../src/features/agendamento/localizacao";

const hoje = new Date(2026, 10, 30, 9); // seg, 30 de nov (local)

const completo: Rascunho = {
  ...rascunhoVazio(hoje),
  carroId: "a1b2c3d4-0001-4a00-8000-000000000001",
  servicoIds: ["b1b2c3d4-0002-4b00-8000-000000000002"],
  tipoAtendimento: "sem_busca",
  inicio: new Date(2026, 11, 1, 10).toISOString(),
};

describe("rascunho do agendamento", () => {
  it("começa hoje, sem nada escolhido", () => {
    const rascunho = rascunhoVazio(hoje);
    expect(rascunho.data).toBe("2026-11-30");
    expect(rascunho.carroId).toBeNull();
  });

  it("lista os próximos dias atravessando o mês", () => {
    expect(proximosDias(hoje, 3)).toEqual(["2026-11-30", "2026-12-01", "2026-12-02"]);
  });

  it("aponta o que falta em cada passo", () => {
    const vazio = rascunhoVazio(hoje);
    expect(errosDoPasso("carro", vazio)).toHaveProperty("carro");
    expect(errosDoPasso("servicos", vazio)).toHaveProperty("servicos");
    expect(errosDoPasso("atendimento", vazio)).toHaveProperty("tipo");
    expect(errosDoPasso("horario", vazio)).toHaveProperty("horario");
    expect(errosDoPasso("horario", completo)).toEqual({});
  });

  it("com busca, exige o endereço mas não o complemento", () => {
    const erros = errosDoPasso("atendimento", { ...completo, tipoAtendimento: "com_busca" });
    expect(Object.keys(erros).sort()).toEqual(["bairro", "logradouro", "numero"]);
  });

  it("monta um pedido válido para o contrato, sem endereço quando o cliente leva", () => {
    const pedido = montarPedido(completo, "Curitiba");
    expect(pedido.endereco).toBeNull();
    expect(novoAgendamentoSchema.safeParse(pedido).success).toBe(true);

    const comBusca = montarPedido({
      ...completo,
      tipoAtendimento: "com_busca",
      endereco: { logradouro: "Rua A", numero: "10", complemento: " ", bairro: "Centro", localizacao: null },
    }, "Curitiba");
    expect(comBusca.endereco).toEqual({ logradouro: "Rua A", numero: "10", bairro: "Centro", cidade: "Curitiba" });
    expect(novoAgendamentoSchema.safeParse(comBusca).success).toBe(true);
  });

  it("marca e desmarca serviços", () => {
    expect(alternarServico(["a"], "b")).toEqual(["a", "b"]);
    expect(alternarServico(["a", "b"], "a")).toEqual(["b"]);
  });
});

describe("endereço pela localização do celular", () => {
  it("converte o resultado do celular, usando subregion quando falta a cidade", () => {
    expect(
      enderecoDoGeocode({
        street: "Rua das Flores",
        streetNumber: "120-150",
        district: "Centro",
        city: null,
        subregion: "Curitiba",
      }),
    ).toEqual({ logradouro: "Rua das Flores", numero: "120", bairro: "Centro", cidade: "Curitiba" });
  });

  it("compara cidades sem acento e maiúsculas", () => {
    expect(mesmaCidade("São José dos Pinhais", "sao jose dos pinhais")).toBe(true);
    expect(mesmaCidade("Curitiba", "Colombo")).toBe(false);
  });

  it("leva as coordenadas para o pedido quando vieram do GPS", () => {
    const localizacao = { latitude: -25.43, longitude: -49.27 };
    const pedido = montarPedido(
      {
        ...completo,
        tipoAtendimento: "com_busca",
        endereco: { logradouro: "Rua A", numero: "10", complemento: "", bairro: "Centro", localizacao },
      },
      "Curitiba",
    );
    expect(pedido.endereco?.localizacao).toEqual(localizacao);
    expect(novoAgendamentoSchema.safeParse(pedido).success).toBe(true);
  });
});

describe("avisos e observações no pedido", () => {
  it("levam os avisos marcados e descartam observação só com espaços", () => {
    const pedido = montarPedido({ ...completo, avisos: ["corta_corrente"], observacoes: "   " }, "Curitiba");
    expect(pedido).toMatchObject({ avisos: ["corta_corrente"], observacoes: null });

    const comTexto = montarPedido({ ...completo, observacoes: " Chave com o porteiro " }, "Curitiba");
    expect(comTexto.observacoes).toBe("Chave com o porteiro");
    expect(novoAgendamentoSchema.safeParse(comTexto).success).toBe(true);
  });
});
