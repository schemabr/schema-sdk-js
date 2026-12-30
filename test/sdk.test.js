import assert from "node:assert/strict";
import { test } from "node:test";

import { CEP, CNPJ, SchemaError, cleanCnpj, isValidCnpj, maskCnpj } from "../dist/index.js";

test("check digits, numeric and alphanumeric", () => {
  assert.equal(isValidCnpj("33.000.167/0001-01"), true);
  assert.equal(isValidCnpj("33.000.167/0001-02"), false);
  assert.equal(isValidCnpj("12.ABC.345/01DE-35"), true);
  assert.equal(isValidCnpj("11.111.111/1111-11"), false);
  assert.equal(cleanCnpj("12.abc.345/01de-35"), "12ABC34501DE35");
  assert.equal(maskCnpj("33000167000101"), "33.000.167/0001-01");
});

const fake = (status, body) => async (url, init) => {
  fake.last = { url, init };
  return new Response(JSON.stringify(body), { status });
};

test("cnpj: the record, the key in the header", async () => {
  const cnpj = new CNPJ({ key: "sk_x", fetch: fake(200, { cnpj: "33000167000101" }) });
  assert.equal((await cnpj.get("33.000.167/0001-01")).cnpj, "33000167000101");
  assert.equal(fake.last.url, "https://cnpj.schema.com.br/v1/cnpj/33000167000101");
  assert.equal(fake.last.init.headers.Authorization, "Bearer sk_x");
  await cnpj.nome("12.abc.345/01de-35");
  assert.equal(fake.last.url, "https://cnpj.schema.com.br/v1/cnpj/12ABC34501DE35/nome");
});

test("cep: its own address and key", async () => {
  const cep = new CEP({ key: "sk_y", fetch: fake(200, { cep: "01001000" }) });
  assert.equal((await cep.get("01001-000")).cep, "01001000");
  assert.equal(fake.last.url, "https://ceps.schema.com.br/v1/cep/01001000");
  assert.equal(fake.last.init.headers.Authorization, "Bearer sk_y");
});

test("404 is null; the others throw", async () => {
  assert.equal(await new CEP({ key: "k", fetch: fake(404, { error: "cep not found" }) }).get("01001-000"), null);
  await assert.rejects(
    new CNPJ({ key: "k", fetch: fake(403, { error: "this key can't use this API" }) }).nome("33000167000101"),
    (e) => e instanceof SchemaError && e.status === 403,
  );
  await assert.rejects(new CEP().get("01001000"), SchemaError);
});
