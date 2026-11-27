const respostaHealth = {
  type: "object",
  required: ["status", "banco", "verificadoEm"],
  properties: {
    status: { type: "string", enum: ["ok", "degradado"] },
    banco: { type: "string", enum: ["ok", "erro"] },
    verificadoEm: { type: "string", format: "date-time" },
  },
} as const;

export const healthSchema = {
  response: {
    200: respostaHealth,
    503: respostaHealth,
  },
} as const;
