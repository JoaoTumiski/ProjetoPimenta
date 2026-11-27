export type StatusDependencia = "ok" | "erro";

export interface ResultadoHealth {
  /** "ok" quando tudo responde; "degradado" quando alguma dependência falhou. */
  status: "ok" | "degradado";
  banco: StatusDependencia;
  verificadoEm: string;
}
