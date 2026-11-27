import { sql } from "drizzle-orm";
import type { Database } from "../../config/database";

export function criarHealthRepository(db: Database) {
  return {
    /** Faz uma consulta mínima para saber se o banco está respondendo. */
    async pingBanco(): Promise<void> {
      await db.execute(sql`select 1`);
    },
  };
}

export type HealthRepository = ReturnType<typeof criarHealthRepository>;
