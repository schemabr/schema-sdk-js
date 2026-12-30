import { Client } from "./client.js";
import type { Cep } from "./types.js";

/**
 * The CEP API. The key is secret: use this on a server, never in a browser.
 *
 *   const cep = new CEP({ key: process.env.SCHEMA_API_KEY });
 *   const endereco = await cep.get("01001-000"); // null when there is none
 */
export class CEP extends Client {
  protected readonly url = "https://ceps.schema.com.br";

  /** A CEP's address, with the town's IBGE code and a point; null when there is none. */
  get(cep: string): Promise<Cep | null> {
    return this.request(`/v1/cep/${encodeURIComponent(cep.replace(/\D/g, ""))}`);
  }
}
