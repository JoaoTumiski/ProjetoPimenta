import { z } from "zod";

// Em desenvolvimento, carrega o .env da raiz do monorepo (se existir).
// Em produção (Vercel), as variáveis vêm do painel e nenhum arquivo é lido.
if (process.env.NODE_ENV !== "production") {
  try {
    process.loadEnvFile(new URL("../../../../.env", import.meta.url));
  } catch {
    // Sem .env: segue com as variáveis já presentes no ambiente.
  }
}

const esquemaEnv = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().int().positive().default(3333),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
});

export type Env = z.infer<typeof esquemaEnv>;

export function carregarEnv(origem: NodeJS.ProcessEnv = process.env): Env {
  const resultado = esquemaEnv.safeParse(origem);
  if (!resultado.success) {
    const problemas = resultado.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(`Variáveis de ambiente inválidas:\n${problemas}`);
  }
  return resultado.data;
}
