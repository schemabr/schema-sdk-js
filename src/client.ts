export interface Options {
  /** Your secret key (sk_…). One key may serve every API, or each API have its own. */
  key?: string;
  /** Another fetch (tests, a proxy). */
  fetch?: typeof fetch;
  /** Milliseconds before a call gives up (default 15 000). */
  timeout?: number;
  /** Another address (tests). */
  baseUrl?: string;
}

/**
 * An answer other than 200 or 404: 400 (bad input), 401 (the key), 403 (the key can't use
 * this API), 429 (out of credits or too fast), 5xx.
 */
export class SchemaError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "SchemaError";
  }
}

/** What every API's class shares: the key and the call. */
export abstract class Client {
  protected abstract readonly url: string;

  constructor(private readonly opts: Options = {}) {}

  /** The resource, or null when there is none (404). */
  protected async request<T>(path: string): Promise<T | null> {
    const { key, baseUrl, timeout = 15_000 } = this.opts;
    if (!key) throw new SchemaError(401, "Schema: set key");
    const res = await (this.opts.fetch ?? fetch)(`${baseUrl ?? this.url}${path}`, {
      headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
      signal: AbortSignal.timeout(timeout),
    });
    if (res.status === 404) return null;
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    if (!res.ok) throw new SchemaError(res.status, body?.error ?? `HTTP ${res.status}`);
    return body as T;
  }
}
