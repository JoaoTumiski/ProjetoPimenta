import { describe, expect, it } from "vitest";
import { linkDoMapa, linkWhatsApp, telefoneInternacional } from "../../src/comum";

describe("contato pelo WhatsApp", () => {
  it("põe o 55 do Brasil em número com DDD e aceita quem já tem", () => {
    expect(telefoneInternacional("(45) 99928-6202")).toBe("5545999286202");
    expect(telefoneInternacional("46 999849585")).toBe("5546999849585");
    expect(telefoneInternacional("+55 45 3333-4444")).toBe("554533334444");
    expect(telefoneInternacional("12345")).toBeNull();
  });

  it("monta o link com a mensagem codificada", () => {
    expect(linkWhatsApp("(45) 99928-6202", "Olá! Tudo bem?")).toBe(
      "https://wa.me/5545999286202?text=Ol%C3%A1!%20Tudo%20bem%3F",
    );
    expect(linkWhatsApp("(45) 99928-6202")).toBe("https://wa.me/5545999286202");
    expect(linkWhatsApp("sem número")).toBeNull();
  });
});

describe("link do mapa", () => {
  const endereco = { logradouro: "Rua A", numero: "10", bairro: "Centro", cidade: "Foz do Iguaçu" };

  it("usa as coordenadas quando existem e o texto quando não", () => {
    expect(linkDoMapa({ ...endereco, localizacao: { latitude: -25.5, longitude: -54.5 } })).toBe(
      "https://www.google.com/maps/search/?api=1&query=-25.5,-54.5",
    );
    expect(linkDoMapa(endereco)).toBe(
      "https://www.google.com/maps/search/?api=1&query=Rua%20A%2C%2010%2C%20Centro%2C%20Foz%20do%20Igua%C3%A7u",
    );
  });
});
