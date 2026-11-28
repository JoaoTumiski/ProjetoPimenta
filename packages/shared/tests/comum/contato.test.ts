import { describe, expect, it } from "vitest";
import { linkWhatsApp, telefoneInternacional } from "../../src/comum";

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
