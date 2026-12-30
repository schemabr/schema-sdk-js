import { Client } from "./client.js";
import type { Cnpj, CompanyName } from "./types.js";

/**
 * The CNPJ API. The key is secret: use this on a server, never in a browser.
 *
 *   const cnpj = new CNPJ({ key: process.env.SCHEMA_API_KEY });
 *   const empresa = await cnpj.get("33.000.167/0001-01"); // null when there is none
 */
export class CNPJ extends Client {
  protected readonly url = "https://cnpj.schema.com.br";

  /** An establishment's record, or null when the CNPJ is not in the Receita's data. */
  get(cnpj: string): Promise<Cnpj | null> {
    return this.request(`/v1/cnpj/${path(cnpj)}`);
  }

  /** Only the company's names: lighter, to check whose a CNPJ is. */
  nome(cnpj: string): Promise<CompanyName | null> {
    return this.request(`/v1/cnpj/${path(cnpj)}/nome`);
  }
}

function path(cnpj: string) {
  return encodeURIComponent(cnpj.replace(/[./\s-]/g, "").toUpperCase());
}
