import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";

export type Database = NodePgDatabase;

export interface Banco {
  db: Database;
  /** Fecha o pool de conexões (usado ao desligar o servidor e nos testes). */
  fechar: () => Promise<void>;
}

/**
 * Cria a conexão com o Postgres (ADR-0025: Drizzle + driver pg).
 *
 * `aoErroDeConexao` recebe erros de conexões ociosas do pool (por exemplo, o
 * banco reiniciou ou o Neon suspendeu a computação). Sem esse tratamento, o
 * evento "error" do pool derruba o processo inteiro da API.
 */
export function criarBanco(
  databaseUrl: string,
  aoErroDeConexao: (erro: Error) => void = (erro) =>
    console.error("Erro em conexão ociosa do Postgres:", erro.message),
): Banco {
  const pool = new pg.Pool({ connectionString: databaseUrl });
  pool.on("error", aoErroDeConexao);
  const db = drizzle({ client: pool });
  return {
    db,
    fechar: () => pool.end(),
  };
}
